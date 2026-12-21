// NEXUS ARENA · app de escritorio (Tauri 2)
// Ventana normal (no pantalla completa) con el sitio de NEXUS, más lo que solo puede hacer un programa:
//  · ícono junto al reloj: abrir, iniciar con Windows, buscar actualizaciones, salir
//  · la ✕ manda la app a la bandeja (sigue avisando de logros y contratos)
//  · una sola copia abierta (si la abres otra vez, aparece la que ya estaba)
//  · recuerda tamaño y posición de la ventana
//  · se actualiza sola desde GitHub Releases
use tauri::{
    menu::{CheckMenuItem, Menu, MenuItem, PredefinedMenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    AppHandle, Manager, WindowEvent,
};
use tauri_plugin_autostart::{MacosLauncher, ManagerExt};
use tauri_plugin_notification::NotificationExt;
use tauri_plugin_updater::UpdaterExt;

fn mostrar(app: &AppHandle) {
    if let Some(w) = app.get_webview_window("main") {
        let _ = w.show();
        let _ = w.unminimize();
        let _ = w.set_focus();
    }
}

fn avisar(app: &AppHandle, titulo: &str, texto: &str) {
    let _ = app.notification().builder().title(titulo).body(texto).show();
}

// Busca una versión nueva; si la hay, la instala y reinicia. `manual` = el jugador lo pidió desde el menú.
async fn actualizar(app: AppHandle, manual: bool) {
    let Ok(up) = app.updater() else { return };
    match up.check().await {
        Ok(Some(nueva)) => {
            avisar(&app, "NEXUS ARENA", &format!("Instalando la versión {}…", nueva.version));
            if nueva.download_and_install(|_, _| {}, || {}).await.is_ok() {
                app.restart();
            } else if manual {
                avisar(&app, "NEXUS ARENA", "No se pudo instalar la actualización. Intenta más tarde.");
            }
        }
        Ok(None) => {
            if manual {
                avisar(&app, "NEXUS ARENA", "Ya tienes la versión más reciente.");
            }
        }
        Err(_) => {
            if manual {
                avisar(&app, "NEXUS ARENA", "No se pudo revisar si hay actualizaciones.");
            }
        }
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        // tiene que ir primero: si ya hay una copia abierta, solo la muestra
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| mostrar(app)))
        .plugin(tauri_plugin_window_state::Builder::default().build())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_autostart::init(MacosLauncher::LaunchAgent, Some(vec!["--minimizada"])))
        .setup(|app| {
            let h = app.handle().clone();

            // menú del ícono junto al reloj
            let abrir = MenuItem::with_id(app, "abrir", "Abrir NEXUS ARENA", true, None::<&str>)?;
            let auto_on = app.autolaunch().is_enabled().unwrap_or(false);
            let auto = CheckMenuItem::with_id(app, "auto", "Iniciar con Windows", true, auto_on, None::<&str>)?;
            let act = MenuItem::with_id(app, "act", "Buscar actualizaciones", true, None::<&str>)?;
            let salir = MenuItem::with_id(app, "salir", "Salir", true, None::<&str>)?;
            let sep = PredefinedMenuItem::separator(app)?;
            let menu = Menu::with_items(app, &[&abrir, &auto, &act, &sep, &salir])?;
            let auto2 = auto.clone();
            TrayIconBuilder::with_id("nexus")
                .icon(app.default_window_icon().unwrap().clone())
                .tooltip("NEXUS ARENA")
                .menu(&menu)
                .show_menu_on_left_click(false)
                .on_menu_event(move |app, e| match e.id.as_ref() {
                    "abrir" => mostrar(app),
                    "auto" => {
                        let al = app.autolaunch();
                        let on = al.is_enabled().unwrap_or(false);
                        let _ = if on { al.disable() } else { al.enable() };
                        let _ = auto2.set_checked(!on);
                    }
                    "act" => {
                        let a = app.clone();
                        tauri::async_runtime::spawn(async move { actualizar(a, true).await });
                    }
                    "salir" => app.exit(0),
                    _ => {}
                })
                .on_tray_icon_event(|tray, e| {
                    if let TrayIconEvent::Click { button: MouseButton::Left, button_state: MouseButtonState::Up, .. } = e {
                        mostrar(tray.app_handle());
                    }
                })
                .build(app)?;

            // si arrancó con Windows, empieza escondida en la bandeja
            if std::env::args().any(|a| a == "--minimizada") {
                if let Some(w) = app.get_webview_window("main") {
                    let _ = w.hide();
                }
            }
            // revisa actualizaciones al abrir (en segundo plano)
            tauri::async_runtime::spawn(async move { actualizar(h, false).await });
            Ok(())
        })
        .on_window_event(|w, e| {
            // la ✕ no cierra: manda la app a la bandeja
            if let WindowEvent::CloseRequested { api, .. } = e {
                if w.label() == "main" {
                    api.prevent_close();
                    let _ = w.hide();
                }
            }
        })
        .run(tauri::generate_context!())
        .expect("no se pudo iniciar NEXUS ARENA");
}
