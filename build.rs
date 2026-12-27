fn main() {
    println!("cargo:rerun-if-changed=ui");
    println!("cargo:rerun-if-changed=ui/assets/brand");
    println!("cargo:rerun-if-changed=ui/assets/clubs");
    println!("cargo:rerun-if-changed=ui/assets/cr7");
    println!("cargo:rerun-if-changed=ui/assets/cr7/crests");
    println!("cargo:rerun-if-changed=ui/assets/utd");
    println!("cargo:rerun-if-changed=ui/assets/dqd-emoji");
    println!("cargo:rerun-if-changed=ui/assets/meme");
    println!("cargo:rerun-if-changed=ui/effects");
    println!("cargo:rerun-if-changed=ui/fonts");
    println!("cargo:rerun-if-changed=icons/icon.ico");
    println!("cargo:rerun-if-changed=capabilities");
    tauri_build::build()
}
