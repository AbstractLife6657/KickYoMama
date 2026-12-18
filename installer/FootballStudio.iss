; 踢你妈 KYM × 赌你妈 BYM Windows Installer Script (Inno Setup 6)
; Build from project root after `cargo build --release --target x86_64-pc-windows-msvc`

#define MyAppName "踢你妈 KYM"
#define MyAppFullName "踢你妈 KYM · 足球数据与实盘中心"
#define MyAppVersion "0.2.0"
#define MyAppPublisher "踢你妈 KYM × 赌你妈 BYM"
#define MyAppExeName "FootballStudio.exe"

[Setup]
AppId={{B7CBBAE1-3503-468C-8F17-DA098F5A1E8C}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppVerName={#MyAppFullName} v{#MyAppVersion}
AppPublisher={#MyAppPublisher}
DefaultDirName={autopf}\{#MyAppName}
DefaultGroupName={#MyAppName}
DisableProgramGroupPage=yes
DisableDirPage=no
DisableWelcomePage=no
PrivilegesRequired=lowest
PrivilegesRequiredOverridesAllowed=dialog
OutputDir=..\release-installer
OutputBaseFilename=踢你妈-KYM-Setup-v{#MyAppVersion}
SetupIconFile=..\icons\icon.ico
UninstallDisplayIcon={app}\{#MyAppExeName}
UninstallDisplayName={#MyAppFullName}
Compression=lzma2/ultra64
SolidCompression=yes
WizardStyle=modern
WizardImageFile=wizard-side.bmp
WizardSmallImageFile=wizard-small.bmp
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
CloseApplications=force
CloseApplicationsFilter={#MyAppExeName}
VersionInfoVersion=0.2.0.0
VersionInfoCompany={#MyAppPublisher}
VersionInfoDescription={#MyAppFullName} 安装程序
VersionInfoProductName={#MyAppName}
VersionInfoProductVersion={#MyAppVersion}

[Languages]
Name: "chinesesimp"; MessagesFile: "compiler:Default.isl"

[Messages]
SetupAppTitle=安装 - {#MyAppName}
SetupWindowTitle=安装 - {#MyAppFullName} v{#MyAppVersion}
UninstallAppTitle=卸载 - {#MyAppName}
UninstallAppFullTitle=卸载 {#MyAppFullName}
ButtonBack=< 上一步(&B)
ButtonNext=下一步(&N) >
ButtonInstall=立即安装(&I)
ButtonOK=确定
ButtonCancel=取消
ButtonYes=是(&Y)
ButtonYesToAll=全是(&A)
ButtonNo=否(&N)
ButtonNoToAll=全否(&O)
ButtonFinish=完成(&F)
ButtonBrowse=浏览(&R)...
ButtonWizardBrowse=浏览(&R)...
ButtonNewFolder=新建文件夹(&M)
WelcomeLabel1=欢迎安装 [name]
WelcomeLabel2=本向导将在您的电脑上安装 [name/ver]。%n%n内置五大联赛高清赛程、当家球星立绘档案、球队荣誉阵容、足一把小游戏，以及一键切换的「赌你妈」实盘盘口与 DeepSeek AI 研报模块。%n%n点击「下一步」继续安装。
ClickNext=点击「下一步」继续，或点击「取消」退出安装。
WizardSelectDir=选择安装位置
SelectDirDesc=您想将 [name] 安装到哪里？
SelectDirLabel3=安装程序将把 [name] 安装到以下文件夹中。
SelectDirBrowseLabel=若要继续，请点击「下一步」。如需选择其他文件夹，请点击「浏览」。
DiskSpaceGBLabel=至少需要 [gb] GB 的可用磁盘空间。
DiskSpaceMBLabel=至少需要 [mb] MB 的可用磁盘空间。
WizardSelectTasks=选择附加任务
SelectTasksDesc=您希望执行哪些附加任务？
SelectTasksLabel2=请选择在安装 [name] 时要执行的附加任务，然后点击「下一步」：
WizardReady=准备安装
ReadyLabel1=安装程序现已准备好在您的电脑上安装 [name]。
ReadyLabel2a=点击「立即安装」开始安装，或点击「上一步」查看或更改设置。
ReadyMemoDir=目标安装位置：
ReadyMemoTasks=附加任务：
WizardInstalling=正在安装
InstallingLabel=正在您的电脑上安装 [name]，请稍候...
StatusExtractFiles=正在释放程序文件...
StatusCreateIcons=正在创建快捷方式...
StatusCreateIniEntries=正在写入配置...
StatusCreateRegistryEntries=正在写入注册表项...
StatusRegisterFiles=正在注册组件...
StatusSavingUninstall=正在保存卸载信息...
StatusRunProgram=正在完成安装...
FinishedHeadingLabel=[name] 安装完成
FinishedLabelNoIcons=安装程序已在您的电脑上完成 [name] 的安装。
FinishedLabel=安装程序已在您的电脑上完成 [name] 的安装。您可以通过桌面或开始菜单快捷方式随时启动软件。
ClickFinish=点击「完成」退出安装向导。
ExitSetupTitle=退出安装
ExitSetupMessage=安装尚未完成。如果现在退出，软件将不会被安装。%n%n确定要退出安装向导吗？
ConfirmUninstall=您确定要完全卸载 %1 及其所有组件吗？
UninstallStatusLabel=正在从您的电脑中移除 %1，请稍候...
UninstalledAll=%1 已成功从您的电脑中卸载。
PrivilegesRequiredOverrideTitle=选择安装模式
PrivilegesRequiredOverrideInstruction=请选择安装范围
PrivilegesRequiredOverrideText1=%1 可以为本机所有用户安装（需要管理员权限），或仅为当前用户安装。
PrivilegesRequiredOverrideText2=%1 可以仅为当前用户安装（免管理员权限），或为所有用户安装。
PrivilegesRequiredOverrideAllUsers=为所有用户安装(&A)
PrivilegesRequiredOverrideAllUsersRecommended=为所有用户安装（推荐）(&A)
PrivilegesRequiredOverrideCurrentUser=仅为我安装(&M)
PrivilegesRequiredOverrideCurrentUserRecommended=仅为我安装（推荐，免管理员权限）(&M)
UninstallDisplayNameMarkAllUsers=所有用户
UninstallDisplayNameMarkCurrentUser=当前用户

[Tasks]
Name: "desktopicon"; Description: "创建桌面快捷方式"; GroupDescription: "附加任务："
Name: "autostart"; Description: "开机自动启动 {#MyAppName}"; GroupDescription: "附加任务："; Flags: unchecked

[Files]
Source: "..\target\x86_64-pc-windows-msvc\release\football-studio.exe"; DestDir: "{app}"; DestName: "{#MyAppExeName}"; Flags: ignoreversion

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; Comment: "{#MyAppFullName}"
Name: "{group}\卸载 {#MyAppName}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon; Comment: "{#MyAppFullName}"

[Registry]
Root: HKCU; Subkey: "Software\Microsoft\Windows\CurrentVersion\Run"; ValueType: string; ValueName: "KickYoMamaFootballStudio"; ValueData: """{app}\{#MyAppExeName}"""; Tasks: autostart; Flags: uninsdeletevalue

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "立即启动 {#MyAppName}"; Flags: nowait postinstall skipifsilent

[Code]
function HasWebView2(): Boolean;
var
  Ver: String;
begin
  Result :=
    (RegQueryStringValue(HKLM64, 'SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}', 'pv', Ver) and (Ver <> '') and (Ver <> '0.0.0.0')) or
    (RegQueryStringValue(HKLM32, 'SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}', 'pv', Ver) and (Ver <> '') and (Ver <> '0.0.0.0')) or
    (RegQueryStringValue(HKCU,   'Software\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}', 'pv', Ver) and (Ver <> '') and (Ver <> '0.0.0.0'));
end;

function InitializeSetup(): Boolean;
var
  ErrCode: Integer;
begin
  Result := True;
  if not HasWebView2() then
  begin
    if MsgBox('检测到当前系统尚未安装 Microsoft Edge WebView2 运行时（软件界面运行必需组件）。' + #13#10 + #13#10 + '是否先打开微软官方页面下载安装 WebView2？' + #13#10 + '（点击「否」可继续完成本软件安装，稍后再安装 WebView2）', mbConfirmation, MB_YESNO) = IDYES then
    begin
      ShellExec('open', 'https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/', '', '', SW_SHOWNORMAL, ewNoWait, ErrCode);
    end;
  end;
end;
