use fern::Dispatch;
use log::LevelFilter;
use std::io;

/// 初始化日志系统
pub fn init_logger() {
    Dispatch::new()
        .format(|out, message, record| {
            out.finish(format_args!(
                "[{}][{}][{}] {}",
                chrono::Local::now().format("%Y-%m-%d %H:%M:%S"),
                record.level(),
                record.target(),
                message
            ))
        })
        .level(LevelFilter::Debug)
        .chain(io::stdout())
        .apply()
        .expect("日志初始化失败");
}
