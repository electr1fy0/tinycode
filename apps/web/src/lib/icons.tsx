/* Centralized Phosphor icon adapter replacing lucide-react across apps/web. */
import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react";
import {
  AlarmIcon as PhAlarm,
  AppWindowIcon as PhAppWindow,
  ArchiveIcon as PhArchive,
  ArrowBendLeftUpIcon as PhArrowBendLeftUp,
  ArrowBendUpLeftIcon as PhArrowBendUpLeft,
  ArrowBendUpRightIcon as PhArrowBendUpRight,
  ArrowCircleUpIcon as PhArrowCircleUp,
  ArrowClockwiseIcon as PhArrowClockwise,
  ArrowCounterClockwiseIcon as PhArrowCounterClockwise,
  ArrowDownIcon as PhArrowDown,
  ArrowLeftIcon as PhArrowLeft,
  ArrowRightIcon as PhArrowRight,
  ArrowSquareDownLeftIcon as PhArrowSquareDownLeft,
  ArrowSquareOutIcon as PhArrowSquareOut,
  ArrowUpIcon as PhArrowUp,
  ArrowUpLeftIcon as PhArrowUpLeft,
  ArrowUpRightIcon as PhArrowUpRight,
  ArrowsClockwiseIcon as PhArrowsClockwise,
  ArrowsDownUpIcon as PhArrowsDownUp,
  ArrowsInLineVerticalIcon as PhArrowsInLineVertical,
  ArrowsInSimpleIcon as PhArrowsInSimple,
  ArrowsLeftRightIcon as PhArrowsLeftRight,
  ArrowsOutLineVerticalIcon as PhArrowsOutLineVertical,
  ArrowsOutSimpleIcon as PhArrowsOutSimple,
  AtIcon as PhAt,
  BatteryFullIcon as PhBatteryFull,
  BellSlashIcon as PhBellSlash,
  BookBookmarkIcon as PhBookBookmark,
  BookOpenIcon as PhBookOpen,
  BookmarkIcon as PhBookmark,
  BrainIcon as PhBrain,
  BroadcastIcon as PhBroadcast,
  BugIcon as PhBug,
  BuildingIcon as PhBuilding,
  CalendarIcon as PhCalendar,
  CalendarDotsIcon as PhCalendarDots,
  CalendarMinusIcon as PhCalendarMinus,
  CalendarPlusIcon as PhCalendarPlus,
  CameraIcon as PhCamera,
  CaretDownIcon as PhCaretDown,
  CaretLeftIcon as PhCaretLeft,
  CaretRightIcon as PhCaretRight,
  CaretUpIcon as PhCaretUp,
  CaretUpDownIcon as PhCaretUpDown,
  ChartBarIcon as PhChartBar,
  ChatIcon as PhChat,
  ChatCenteredDotsIcon as PhChatCenteredDots,
  ChatCircleIcon as PhChatCircle,
  ChatSlashIcon as PhChatSlash,
  ChatTextIcon as PhChatText,
  ChatsIcon as PhChats,
  CheckIcon as PhCheck,
  CheckCircleIcon as PhCheckCircle,
  ChecksIcon as PhChecks,
  CircleIcon as PhCircle,
  CircleDashedIcon as PhCircleDashed,
  CircleNotchIcon as PhCircleNotch,
  ClipboardTextIcon as PhClipboardText,
  ClockIcon as PhClock,
  ClockCountdownIcon as PhClockCountdown,
  ClockCounterClockwiseIcon as PhClockCounterClockwise,
  CloudIcon as PhCloud,
  CloudArrowDownIcon as PhCloudArrowDown,
  CloudArrowUpIcon as PhCloudArrowUp,
  CloudSlashIcon as PhCloudSlash,
  CodeIcon as PhCode,
  CodeSimpleIcon as PhCodeSimple,
  ColumnsIcon as PhColumns,
  CopyIcon as PhCopy,
  CornersOutIcon as PhCornersOut,
  CpuIcon as PhCpu,
  CubeIcon as PhCube,
  CursorIcon as PhCursor,
  CursorClickIcon as PhCursorClick,
  DatabaseIcon as PhDatabase,
  DeviceMobileIcon as PhDeviceMobile,
  DeviceTabletIcon as PhDeviceTablet,
  DevicesIcon as PhDevices,
  DotOutlineIcon as PhDotOutline,
  DotsSixVerticalIcon as PhDotsSixVertical,
  DotsThreeIcon as PhDotsThree,
  DotsThreeVerticalIcon as PhDotsThreeVertical,
  DownloadIcon as PhDownload,
  EnvelopeIcon as PhEnvelope,
  EnvelopeOpenIcon as PhEnvelopeOpen,
  EraserIcon as PhEraser,
  EyeIcon as PhEye,
  EyeSlashIcon as PhEyeSlash,
  FileIcon as PhFile,
  FileCodeIcon as PhFileCode,
  FileJsIcon as PhFileJs,
  FileMagnifyingGlassIcon as PhFileMagnifyingGlass,
  FileTextIcon as PhFileText,
  FileXlsIcon as PhFileXls,
  FilesIcon as PhFiles,
  FilmStripIcon as PhFilmStrip,
  FingerprintIcon as PhFingerprint,
  FlaskIcon as PhFlask,
  FlowArrowIcon as PhFlowArrow,
  FolderIcon as PhFolder,
  FolderMinusIcon as PhFolderMinus,
  FolderOpenIcon as PhFolderOpen,
  FolderPlusIcon as PhFolderPlus,
  FolderSimpleIcon as PhFolderSimple,
  FunnelIcon as PhFunnel,
  GaugeIcon as PhGauge,
  GearIcon as PhGear,
  GiftIcon as PhGift,
  GitBranchIcon as PhGitBranch,
  GitCommitIcon as PhGitCommit,
  GitDiffIcon as PhGitDiff,
  GitForkIcon as PhGitFork,
  GitMergeIcon as PhGitMerge,
  GitPullRequestIcon as PhGitPullRequest,
  GlobeIcon as PhGlobe,
  GlobeSimpleIcon as PhGlobeSimple,
  HammerIcon as PhHammer,
  HardDriveIcon as PhHardDrive,
  HardDrivesIcon as PhHardDrives,
  HashIcon as PhHash,
  HeadphonesIcon as PhHeadphones,
  HourglassIcon as PhHourglass,
  HouseIcon as PhHouse,
  ImageIcon as PhImage,
  InfoIcon as PhInfo,
  KeyIcon as PhKey,
  KeyboardIcon as PhKeyboard,
  LaptopIcon as PhLaptop,
  LayoutIcon as PhLayout,
  LightbulbIcon as PhLightbulb,
  LightningIcon as PhLightning,
  LinkIcon as PhLink,
  LinkBreakIcon as PhLinkBreak,
  LinkSimpleIcon as PhLinkSimple,
  LinkSimpleBreakIcon as PhLinkSimpleBreak,
  ListIcon as PhList,
  ListChecksIcon as PhListChecks,
  ListMagnifyingGlassIcon as PhListMagnifyingGlass,
  ListPlusIcon as PhListPlus,
  LockIcon as PhLock,
  LockOpenIcon as PhLockOpen,
  MagnifyingGlassIcon as PhMagnifyingGlass,
  MemoryIcon as PhMemory,
  MicrophoneIcon as PhMicrophone,
  MicrophoneSlashIcon as PhMicrophoneSlash,
  MinusIcon as PhMinus,
  MonitorIcon as PhMonitor,
  MonitorArrowUpIcon as PhMonitorArrowUp,
  MoonIcon as PhMoon,
  NetworkIcon as PhNetwork,
  NotePencilIcon as PhNotePencil,
  PackageIcon as PhPackage,
  PaintBrushIcon as PhPaintBrush,
  PaletteIcon as PhPalette,
  PaperPlaneTiltIcon as PhPaperPlaneTilt,
  PaperclipIcon as PhPaperclip,
  ParagraphIcon as PhParagraph,
  PathIcon as PhPath,
  PauseIcon as PhPause,
  PencilIcon as PhPencil,
  PencilLineIcon as PhPencilLine,
  PictureInPictureIcon as PhPictureInPicture,
  PlayIcon as PhPlay,
  PlugIcon as PhPlug,
  PlugsIcon as PhPlugs,
  PlugsConnectedIcon as PhPlugsConnected,
  PlusIcon as PhPlus,
  PowerIcon as PhPower,
  PresentationIcon as PhPresentation,
  ProhibitIcon as PhProhibit,
  PulseIcon as PhPulse,
  PushPinIcon as PhPushPin,
  PushPinSlashIcon as PhPushPinSlash,
  QrCodeIcon as PhQrCode,
  QuestionIcon as PhQuestion,
  QuotesIcon as PhQuotes,
  RobotIcon as PhRobot,
  RowsIcon as PhRows,
  ScalesIcon as PhScales,
  ScanIcon as PhScan,
  ScrollIcon as PhScroll,
  SelectionIcon as PhSelection,
  ShareIcon as PhShare,
  ShieldIcon as PhShield,
  ShieldCheckIcon as PhShieldCheck,
  ShieldSlashIcon as PhShieldSlash,
  ShieldWarningIcon as PhShieldWarning,
  ShuffleIcon as PhShuffle,
  SidebarIcon as PhSidebar,
  SidebarSimpleIcon as PhSidebarSimple,
  SignInIcon as PhSignIn,
  SlidersHorizontalIcon as PhSlidersHorizontal,
  SmileyIcon as PhSmiley,
  SpeakerHighIcon as PhSpeakerHigh,
  SpeakerNoneIcon as PhSpeakerNone,
  SpeakerSlashIcon as PhSpeakerSlash,
  SquareIcon as PhSquare,
  SquareSplitHorizontalIcon as PhSquareSplitHorizontal,
  SquareSplitVerticalIcon as PhSquareSplitVertical,
  SquaresFourIcon as PhSquaresFour,
  StackIcon as PhStack,
  StackSimpleIcon as PhStackSimple,
  StarIcon as PhStar,
  StopCircleIcon as PhStopCircle,
  SunIcon as PhSun,
  TableIcon as PhTable,
  TagIcon as PhTag,
  TargetIcon as PhTarget,
  TerminalIcon as PhTerminal,
  TerminalWindowIcon as PhTerminalWindow,
  TextAlignJustifyIcon as PhTextAlignJustify,
  TextAlignLeftIcon as PhTextAlignLeft,
  TextTIcon as PhTextT,
  TicketIcon as PhTicket,
  TimerIcon as PhTimer,
  TranslateIcon as PhTranslate,
  TrashIcon as PhTrash,
  TrayIcon as PhTray,
  TreeStructureIcon as PhTreeStructure,
  TreeViewIcon as PhTreeView,
  TrendDownIcon as PhTrendDown,
  TrendUpIcon as PhTrendUp,
  UploadIcon as PhUpload,
  UserIcon as PhUser,
  UserCheckIcon as PhUserCheck,
  UserGearIcon as PhUserGear,
  UserMinusIcon as PhUserMinus,
  UserPlusIcon as PhUserPlus,
  UsersIcon as PhUsers,
  WarningIcon as PhWarning,
  WarningCircleIcon as PhWarningCircle,
  WarningOctagonIcon as PhWarningOctagon,
  WaveformIcon as PhWaveform,
  WifiSlashIcon as PhWifiSlash,
  WrenchIcon as PhWrench,
  XIcon as PhX,
  XCircleIcon as PhXCircle,
} from "@phosphor-icons/react";
import { createElement, forwardRef, type ComponentPropsWithoutRef, type ForwardRefExoticComponent, type RefAttributes } from "react";

export type IconNode = ReadonlyArray<readonly [string, Readonly<Record<string, string | number>>]>;

export interface LucideProps extends Omit<ComponentPropsWithoutRef<"svg">, "ref"> {
  size?: string | number | undefined;
  strokeWidth?: string | number | undefined;
  absoluteStrokeWidth?: boolean | undefined;
  weight?: IconWeight | undefined;
  mirrored?: boolean | undefined;
}

export type LucideIcon = ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>>;

function resolveWeight(
  weight: IconWeight | undefined,
  strokeWidth: string | number | undefined,
  fill: string | undefined,
): IconWeight {
  if (weight) return weight;
  if (fill && fill !== "none" && fill !== "transparent") return "fill";
  if (strokeWidth !== undefined) {
    const numeric = typeof strokeWidth === "number" ? strokeWidth : Number.parseFloat(strokeWidth);
    if (Number.isFinite(numeric)) {
      if (numeric <= 1.25) return "thin";
      if (numeric < 1.65) return "light";
      if (numeric >= 2.35) return "bold";
    }
  }
  return "regular";
}

export function fromPhosphor(IconComponent: PhosphorIcon, displayName: string): LucideIcon {
  const Wrapped = forwardRef<SVGSVGElement, LucideProps>(function PhosphorWrapper(
    {
      size = 24,
      strokeWidth,
      absoluteStrokeWidth: _absoluteStrokeWidth,
      fill,
      stroke: _stroke,
      strokeLinecap: _strokeLinecap,
      strokeLinejoin: _strokeLinejoin,
      weight,
      color,
      mirrored,
      "aria-hidden": ariaHidden,
      ...rest
    },
    ref,
  ) {
    const resolvedWeight = resolveWeight(weight, strokeWidth, fill);
    return (
      <IconComponent
        ref={ref}
        size={size}
        weight={resolvedWeight}
        {...(color !== undefined ? { color } : {})}
        {...(mirrored !== undefined ? { mirrored } : {})}
        data-icon="phosphor"
        aria-hidden={rest["aria-label"] ? ariaHidden : (ariaHidden ?? true)}
        {...rest}
      />
    );
  });
  Wrapped.displayName = displayName;
  return Wrapped;
}

export function createLucideIcon(iconName: string, iconNode: IconNode): LucideIcon {
  const CustomIcon = forwardRef<SVGSVGElement, LucideProps>(function CustomVectorIcon(
    {
      size = 24,
      strokeWidth = 1.5,
      absoluteStrokeWidth: _absoluteStrokeWidth,
      weight: _weight,
      mirrored: _mirrored,
      fill = "none",
      stroke = "currentColor",
      strokeLinecap = "round",
      strokeLinejoin = "round",
      "aria-hidden": ariaHidden,
      ...rest
    },
    ref,
  ) {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeLinejoin={strokeLinejoin}
        data-icon={iconName}
        aria-hidden={rest["aria-label"] ? ariaHidden : (ariaHidden ?? true)}
        {...rest}
      >
        {iconNode.map(([tag, attrs], index) => {
          const { key, ...restAttrs } = attrs;
          return createElement(tag, { ...restAttrs, key: key ?? index });
        })}
      </svg>
    );
  });
  CustomIcon.displayName = iconName;
  return CustomIcon;
}

export const ActivityIcon = fromPhosphor(PhPulse, "ActivityIcon");
export const AlarmClockIcon = fromPhosphor(PhAlarm, "AlarmClockIcon");
export const AlarmClockOffIcon = fromPhosphor(PhBellSlash, "AlarmClockOffIcon");
export const AlertTriangleIcon = fromPhosphor(PhWarning, "AlertTriangleIcon");
export const AppWindowIcon = fromPhosphor(PhAppWindow, "AppWindowIcon");
export const ArchiveIcon = fromPhosphor(PhArchive, "ArchiveIcon");
export const ArchiveX = ArchiveIcon;
export const ArrowDownIcon = fromPhosphor(PhArrowDown, "ArrowDownIcon");
export const ArrowDownUpIcon = fromPhosphor(PhArrowsDownUp, "ArrowDownUpIcon");
export const ArrowLeft = fromPhosphor(PhArrowLeft, "ArrowLeft");
export const ArrowLeftIcon = ArrowLeft;
export const ArrowRight = fromPhosphor(PhArrowRight, "ArrowRight");
export const ArrowRightIcon = ArrowRight;
export const ArrowRightLeftIcon = fromPhosphor(PhArrowsLeftRight, "ArrowRightLeftIcon");
export const ArrowUpCircleIcon = fromPhosphor(PhArrowCircleUp, "ArrowUpCircleIcon");
export const ArrowUpDownIcon = ArrowDownUpIcon;
export const ArrowUpIcon = fromPhosphor(PhArrowUp, "ArrowUpIcon");
export const ArrowUpLeftIcon = fromPhosphor(PhArrowUpLeft, "ArrowUpLeftIcon");
export const ArrowUpRight = fromPhosphor(PhArrowUpRight, "ArrowUpRight");
export const ArrowUpRightIcon = ArrowUpRight;
export const AtSignIcon = fromPhosphor(PhAt, "AtSignIcon");
export const AudioLinesIcon = fromPhosphor(PhWaveform, "AudioLinesIcon");
export const BatteryIcon = fromPhosphor(PhBatteryFull, "BatteryIcon");
export const BlocksIcon = fromPhosphor(PhSquaresFour, "BlocksIcon");
export const BookMarkedIcon = fromPhosphor(PhBookBookmark, "BookMarkedIcon");
export const BookOpenIcon = fromPhosphor(PhBookOpen, "BookOpenIcon");
export const BookmarkIcon = fromPhosphor(PhBookmark, "BookmarkIcon");
export const Bot = fromPhosphor(PhRobot, "Bot");
export const BotIcon = Bot;
export const Box = fromPhosphor(PhCube, "Box");
export const BrainIcon = fromPhosphor(PhBrain, "BrainIcon");
export const BugIcon = fromPhosphor(PhBug, "BugIcon");
export const BuildingIcon = fromPhosphor(PhBuilding, "BuildingIcon");
export const CableIcon = fromPhosphor(PhPlugsConnected, "CableIcon");
export const CalendarArrowDownIcon = fromPhosphor(PhCalendarMinus, "CalendarArrowDownIcon");
export const CalendarArrowUpIcon = fromPhosphor(PhCalendarPlus, "CalendarArrowUpIcon");
export const CalendarClockIcon = fromPhosphor(PhCalendarDots, "CalendarClockIcon");
export const CalendarIcon = fromPhosphor(PhCalendar, "CalendarIcon");
export const Camera = fromPhosphor(PhCamera, "Camera");
export const ChartNoAxesColumnIcon = fromPhosphor(PhChartBar, "ChartNoAxesColumnIcon");
export const Check = fromPhosphor(PhCheck, "Check");
export const CheckCheckIcon = fromPhosphor(PhChecks, "CheckCheckIcon");
export const CheckCircle2Icon = fromPhosphor(PhCheckCircle, "CheckCircle2Icon");
export const CheckIcon = Check;
export const ChevronDown = fromPhosphor(PhCaretDown, "ChevronDown");
export const ChevronDownIcon = ChevronDown;
export const ChevronLeft = fromPhosphor(PhCaretLeft, "ChevronLeft");
export const ChevronLeftIcon = ChevronLeft;
export const ChevronRight = fromPhosphor(PhCaretRight, "ChevronRight");
export const ChevronRightIcon = ChevronRight;
export const ChevronUpIcon = fromPhosphor(PhCaretUp, "ChevronUpIcon");
export const ChevronsDownUpIcon = fromPhosphor(PhArrowsInLineVertical, "ChevronsDownUpIcon");
export const ChevronsLeftRightEllipsisIcon = fromPhosphor(PhDotsThree, "ChevronsLeftRightEllipsisIcon");
export const ChevronsUpDownIcon = fromPhosphor(PhCaretUpDown, "ChevronsUpDownIcon");
export const CircleAlert = fromPhosphor(PhWarningCircle, "CircleAlert");
export const CircleAlertIcon = CircleAlert;
export const CircleArrowUpIcon = ArrowUpCircleIcon;
export const CircleCheckIcon = CheckCircle2Icon;
export const CircleDashedIcon = fromPhosphor(PhCircleDashed, "CircleDashedIcon");
export const CircleDotDashedIcon = CircleDashedIcon;
export const CircleDotIcon = fromPhosphor(PhDotOutline, "CircleDotIcon");
export const CircleHelpIcon = fromPhosphor(PhQuestion, "CircleHelpIcon");
export const CircleIcon = fromPhosphor(PhCircle, "CircleIcon");
export const CircleSlashIcon = fromPhosphor(PhProhibit, "CircleSlashIcon");
export const CircleStopIcon = fromPhosphor(PhStopCircle, "CircleStopIcon");
export const CircleXIcon = fromPhosphor(PhXCircle, "CircleXIcon");
export const ClipboardCopyIcon = fromPhosphor(PhClipboardText, "ClipboardCopyIcon");
export const Clock3Icon = fromPhosphor(PhClock, "Clock3Icon");
export const ClockAlertIcon = fromPhosphor(PhClockCountdown, "ClockAlertIcon");
export const ClockIcon = Clock3Icon;
export const CloudDownloadIcon = fromPhosphor(PhCloudArrowDown, "CloudDownloadIcon");
export const CloudIcon = fromPhosphor(PhCloud, "CloudIcon");
export const CloudOffIcon = fromPhosphor(PhCloudSlash, "CloudOffIcon");
export const CloudUploadIcon = fromPhosphor(PhCloudArrowUp, "CloudUploadIcon");
export const Code2Icon = fromPhosphor(PhCode, "Code2Icon");
export const CodeIcon = Code2Icon;
export const CodeXmlIcon = fromPhosphor(PhCodeSimple, "CodeXmlIcon");
export const Columns2Icon = fromPhosphor(PhColumns, "Columns2Icon");
export const CopyIcon = fromPhosphor(PhCopy, "CopyIcon");
export const CornerLeftUpIcon = fromPhosphor(PhArrowBendLeftUp, "CornerLeftUpIcon");
export const CornerUpRightIcon = fromPhosphor(PhArrowBendUpRight, "CornerUpRightIcon");
export const CpuIcon = fromPhosphor(PhCpu, "CpuIcon");
export const DatabaseIcon = fromPhosphor(PhDatabase, "DatabaseIcon");
export const DownloadIcon = fromPhosphor(PhDownload, "DownloadIcon");
export const EllipsisIcon = ChevronsLeftRightEllipsisIcon;
export const EraserIcon = fromPhosphor(PhEraser, "EraserIcon");
export const ExternalLink = fromPhosphor(PhArrowSquareOut, "ExternalLink");
export const ExternalLinkIcon = ExternalLink;
export const EyeIcon = fromPhosphor(PhEye, "EyeIcon");
export const EyeOffIcon = fromPhosphor(PhEyeSlash, "EyeOffIcon");
export const FileCode2Icon = fromPhosphor(PhFileCode, "FileCode2Icon");
export const FileDiff = fromPhosphor(PhGitDiff, "FileDiff");
export const FileDiffIcon = FileDiff;
export const FileIcon = fromPhosphor(PhFile, "FileIcon");
export const FileJsonIcon = fromPhosphor(PhFileJs, "FileJsonIcon");
export const FileSearchIcon = fromPhosphor(PhFileMagnifyingGlass, "FileSearchIcon");
export const FileSpreadsheetIcon = fromPhosphor(PhFileXls, "FileSpreadsheetIcon");
export const FileTextIcon = fromPhosphor(PhFileText, "FileTextIcon");
export const Files = fromPhosphor(PhFiles, "Files");
export const FilmIcon = fromPhosphor(PhFilmStrip, "FilmIcon");
export const FingerprintPatternIcon = fromPhosphor(PhFingerprint, "FingerprintPatternIcon");
export const FlaskConicalIcon = fromPhosphor(PhFlask, "FlaskConicalIcon");
export const FlaskConicalOffIcon = FlaskConicalIcon;
export const FoldVerticalIcon = ChevronsDownUpIcon;
export const FolderClosedIcon = fromPhosphor(PhFolder, "FolderClosedIcon");
export const FolderCodeIcon = fromPhosphor(PhFolderSimple, "FolderCodeIcon");
export const FolderGit2Icon = FolderCodeIcon;
export const FolderGitIcon = FolderCodeIcon;
export const FolderIcon = FolderClosedIcon;
export const FolderOpenIcon = fromPhosphor(PhFolderOpen, "FolderOpenIcon");
export const FolderPlusIcon = fromPhosphor(PhFolderPlus, "FolderPlusIcon");
export const FolderSearchIcon = FolderClosedIcon;
export const FolderTree = fromPhosphor(PhTreeView, "FolderTree");
export const FolderTreeIcon = FolderTree;
export const FolderXIcon = fromPhosphor(PhFolderMinus, "FolderXIcon");
export const GaugeIcon = fromPhosphor(PhGauge, "GaugeIcon");
export const GiftIcon = fromPhosphor(PhGift, "GiftIcon");
export const GitBranchIcon = fromPhosphor(PhGitBranch, "GitBranchIcon");
export const GitBranchPlusIcon = GitBranchIcon;
export const GitCommitHorizontalIcon = fromPhosphor(PhGitCommit, "GitCommitHorizontalIcon");
export const GitCommitIcon = GitCommitHorizontalIcon;
export const GitForkIcon = fromPhosphor(PhGitFork, "GitForkIcon");
export const GitMergeIcon = fromPhosphor(PhGitMerge, "GitMergeIcon");
export const GitPullRequestArrowIcon = fromPhosphor(PhGitPullRequest, "GitPullRequestArrowIcon");
export const GitPullRequestClosedIcon = GitPullRequestArrowIcon;
export const GitPullRequestDraftIcon = GitPullRequestArrowIcon;
export const Globe = fromPhosphor(PhGlobe, "Globe");
export const Globe2 = fromPhosphor(PhGlobeSimple, "Globe2");
export const GlobeIcon = Globe;
export const GripVerticalIcon = fromPhosphor(PhDotsSixVertical, "GripVerticalIcon");
export const HammerIcon = fromPhosphor(PhHammer, "HammerIcon");
export const HardDriveIcon = fromPhosphor(PhHardDrive, "HardDriveIcon");
export const HashIcon = fromPhosphor(PhHash, "HashIcon");
export const HeadphonesIcon = fromPhosphor(PhHeadphones, "HeadphonesIcon");
export const History = fromPhosphor(PhClockCounterClockwise, "History");
export const HistoryIcon = History;
export const Home = fromPhosphor(PhHouse, "Home");
export const HourglassIcon = fromPhosphor(PhHourglass, "HourglassIcon");
export const ImageIcon = fromPhosphor(PhImage, "ImageIcon");
export const InboxIcon = fromPhosphor(PhTray, "InboxIcon");
export const InfoIcon = fromPhosphor(PhInfo, "InfoIcon");
export const KeyRoundIcon = fromPhosphor(PhKey, "KeyRoundIcon");
export const Keyboard = fromPhosphor(PhKeyboard, "Keyboard");
export const KeyboardIcon = Keyboard;
export const LanguagesIcon = fromPhosphor(PhTranslate, "LanguagesIcon");
export const LaptopIcon = fromPhosphor(PhLaptop, "LaptopIcon");
export const LayersIcon = fromPhosphor(PhStack, "LayersIcon");
export const LayoutGridIcon = BlocksIcon;
export const LightbulbIcon = fromPhosphor(PhLightbulb, "LightbulbIcon");
export const Link2 = fromPhosphor(PhLinkSimple, "Link2");
export const Link2Icon = Link2;
export const Link2OffIcon = fromPhosphor(PhLinkSimpleBreak, "Link2OffIcon");
export const LinkIcon = fromPhosphor(PhLink, "LinkIcon");
export const ListChecksIcon = fromPhosphor(PhListChecks, "ListChecksIcon");
export const ListFilterIcon = fromPhosphor(PhFunnel, "ListFilterIcon");
export const ListPlusIcon = fromPhosphor(PhListPlus, "ListPlusIcon");
export const ListTodoIcon = ListChecksIcon;
export const ListTreeIcon = fromPhosphor(PhTreeStructure, "ListTreeIcon");
export const LoaderCircleIcon = fromPhosphor(PhCircleNotch, "LoaderCircleIcon");
export const LockIcon = fromPhosphor(PhLock, "LockIcon");
export const LockOpenIcon = fromPhosphor(PhLockOpen, "LockOpenIcon");
export const LogInIcon = fromPhosphor(PhSignIn, "LogInIcon");
export const MailIcon = fromPhosphor(PhEnvelope, "MailIcon");
export const MailOpenIcon = fromPhosphor(PhEnvelopeOpen, "MailOpenIcon");
export const Maximize = fromPhosphor(PhCornersOut, "Maximize");
export const Maximize2Icon = fromPhosphor(PhArrowsOutSimple, "Maximize2Icon");
export const MaximizeIcon = Maximize;
export const MemoryStickIcon = fromPhosphor(PhMemory, "MemoryStickIcon");
export const MessageCircle = fromPhosphor(PhChatCircle, "MessageCircle");
export const MessageCircleIcon = MessageCircle;
export const MessageCircleQuestionIcon = CircleHelpIcon;
export const MessageSquareDashedIcon = fromPhosphor(PhTray, "MessageSquareDashedIcon");
export const MessageSquareIcon = fromPhosphor(PhChat, "MessageSquareIcon");
export const MessageSquareOffIcon = fromPhosphor(PhChatSlash, "MessageSquareOffIcon");
export const MessageSquarePlusIcon = fromPhosphor(PhChatCenteredDots, "MessageSquarePlusIcon");
export const MessageSquareTextIcon = fromPhosphor(PhChatText, "MessageSquareTextIcon");
export const MessageSquareWarningIcon = CircleAlert;
export const MessagesSquare = fromPhosphor(PhChats, "MessagesSquare");
export const MessagesSquareIcon = MessagesSquare;
export const MicIcon = fromPhosphor(PhMicrophone, "MicIcon");
export const MicOffIcon = fromPhosphor(PhMicrophoneSlash, "MicOffIcon");
export const Minimize2Icon = fromPhosphor(PhArrowsInSimple, "Minimize2Icon");
export const Minus = fromPhosphor(PhMinus, "Minus");
export const MinusIcon = Minus;
export const MonitorIcon = fromPhosphor(PhMonitor, "MonitorIcon");
export const MonitorSmartphoneIcon = fromPhosphor(PhDevices, "MonitorSmartphoneIcon");
export const MonitorUpIcon = fromPhosphor(PhMonitorArrowUp, "MonitorUpIcon");
export const MoonIcon = fromPhosphor(PhMoon, "MoonIcon");
export const MoreHorizontal = ChevronsLeftRightEllipsisIcon;
export const MoreHorizontalIcon = ChevronsLeftRightEllipsisIcon;
export const MoreVertical = fromPhosphor(PhDotsThreeVertical, "MoreVertical");
export const MousePointer2 = fromPhosphor(PhCursor, "MousePointer2");
export const MousePointer2Icon = MousePointer2;
export const MousePointerClick = fromPhosphor(PhCursorClick, "MousePointerClick");
export const MousePointerClickIcon = MousePointerClick;
export const MoveUpRightIcon = ArrowUpRight;
export const NetworkIcon = fromPhosphor(PhNetwork, "NetworkIcon");
export const OctagonAlertIcon = fromPhosphor(PhWarningOctagon, "OctagonAlertIcon");
export const OctagonXIcon = OctagonAlertIcon;
export const PackageIcon = fromPhosphor(PhPackage, "PackageIcon");
export const PackageOpenIcon = PackageIcon;
export const PackagePlusIcon = PackageIcon;
export const PaintbrushIcon = fromPhosphor(PhPaintBrush, "PaintbrushIcon");
export const PaletteIcon = fromPhosphor(PhPalette, "PaletteIcon");
export const PanelBottomIcon = fromPhosphor(PhSquareSplitVertical, "PanelBottomIcon");
export const PanelLeftCloseIcon = fromPhosphor(PhSidebarSimple, "PanelLeftCloseIcon");
export const PanelLeftIcon = PanelLeftCloseIcon;
export const PanelRightIcon = fromPhosphor(PhSidebar, "PanelRightIcon");
export const PanelsTopLeftIcon = fromPhosphor(PhLayout, "PanelsTopLeftIcon");
export const PaperclipIcon = fromPhosphor(PhPaperclip, "PaperclipIcon");
export const PauseIcon = fromPhosphor(PhPause, "PauseIcon");
export const PenLineIcon = fromPhosphor(PhPencilLine, "PenLineIcon");
export const PencilIcon = fromPhosphor(PhPencil, "PencilIcon");
export const PictureInPicture2 = fromPhosphor(PhPictureInPicture, "PictureInPicture2");
export const PilcrowIcon = fromPhosphor(PhParagraph, "PilcrowIcon");
export const PinIcon = fromPhosphor(PhPushPin, "PinIcon");
export const PinOffIcon = fromPhosphor(PhPushPinSlash, "PinOffIcon");
export const Play = fromPhosphor(PhPlay, "Play");
export const PlayIcon = Play;
export const Plug2Icon = fromPhosphor(PhPlugs, "Plug2Icon");
export const PlugIcon = fromPhosphor(PhPlug, "PlugIcon");
export const Plus = fromPhosphor(PhPlus, "Plus");
export const PlusIcon = Plus;
export const Power = fromPhosphor(PhPower, "Power");
export const PresentationIcon = fromPhosphor(PhPresentation, "PresentationIcon");
export const QrCodeIcon = fromPhosphor(PhQrCode, "QrCodeIcon");
export const QuoteIcon = fromPhosphor(PhQuotes, "QuoteIcon");
export const RadioTower = fromPhosphor(PhBroadcast, "RadioTower");
export const Redo2Icon = fromPhosphor(PhArrowClockwise, "Redo2Icon");
export const RefreshCwIcon = fromPhosphor(PhArrowsClockwise, "RefreshCwIcon");
export const ReplyIcon = fromPhosphor(PhArrowBendUpLeft, "ReplyIcon");
export const RotateCcw = fromPhosphor(PhArrowCounterClockwise, "RotateCcw");
export const RotateCcwIcon = RotateCcw;
export const RotateCwIcon = Redo2Icon;
export const RouteIcon = fromPhosphor(PhPath, "RouteIcon");
export const Rows3Icon = fromPhosphor(PhRows, "Rows3Icon");
export const ScaleIcon = fromPhosphor(PhScales, "ScaleIcon");
export const ScanIcon = fromPhosphor(PhScan, "ScanIcon");
export const ScrollTextIcon = fromPhosphor(PhScroll, "ScrollTextIcon");
export const SearchIcon = fromPhosphor(PhMagnifyingGlass, "SearchIcon");
export const SendIcon = fromPhosphor(PhPaperPlaneTilt, "SendIcon");
export const ServerIcon = fromPhosphor(PhHardDrives, "ServerIcon");
export const Settings2Icon = fromPhosphor(PhSlidersHorizontal, "Settings2Icon");
export const SettingsIcon = fromPhosphor(PhGear, "SettingsIcon");
export const ShareIcon = fromPhosphor(PhShare, "ShareIcon");
export const ShieldCheckIcon = fromPhosphor(PhShieldCheck, "ShieldCheckIcon");
export const ShieldIcon = fromPhosphor(PhShield, "ShieldIcon");
export const ShieldOffIcon = fromPhosphor(PhShieldSlash, "ShieldOffIcon");
export const ShieldQuestionIcon = fromPhosphor(PhShieldWarning, "ShieldQuestionIcon");
export const ShuffleIcon = fromPhosphor(PhShuffle, "ShuffleIcon");
export const SlidersHorizontal = Settings2Icon;
export const SlidersHorizontalIcon = Settings2Icon;
export const Smartphone = fromPhosphor(PhDeviceMobile, "Smartphone");
export const SmartphoneIcon = Smartphone;
export const SmilePlusIcon = fromPhosphor(PhSmiley, "SmilePlusIcon");
export const Square = fromPhosphor(PhSquare, "Square");
export const SquareArrowDownLeftIcon = fromPhosphor(PhArrowSquareDownLeft, "SquareArrowDownLeftIcon");
export const SquareArrowOutUpRightIcon = ExternalLink;
export const SquareDashedIcon = fromPhosphor(PhSelection, "SquareDashedIcon");
export const SquareIcon = Square;
export const SquareMenuIcon = fromPhosphor(PhList, "SquareMenuIcon");
export const SquarePenIcon = fromPhosphor(PhNotePencil, "SquarePenIcon");
export const SquareSplitHorizontal = fromPhosphor(PhSquareSplitHorizontal, "SquareSplitHorizontal");
export const SquareSplitVertical = PanelBottomIcon;
export const StarIcon = fromPhosphor(PhStar, "StarIcon");
export const SunIcon = fromPhosphor(PhSun, "SunIcon");
export const Table2Icon = fromPhosphor(PhTable, "Table2Icon");
export const TabletIcon = fromPhosphor(PhDeviceTablet, "TabletIcon");
export const TagIcon = fromPhosphor(PhTag, "TagIcon");
export const TargetIcon = fromPhosphor(PhTarget, "TargetIcon");
export const TerminalIcon = fromPhosphor(PhTerminal, "TerminalIcon");
export const TerminalSquare = fromPhosphor(PhTerminalWindow, "TerminalSquare");
export const TextIcon = fromPhosphor(PhTextAlignLeft, "TextIcon");
export const TextSearchIcon = fromPhosphor(PhListMagnifyingGlass, "TextSearchIcon");
export const TextWrapIcon = fromPhosphor(PhTextAlignJustify, "TextWrapIcon");
export const TicketIcon = fromPhosphor(PhTicket, "TicketIcon");
export const TimerIcon = fromPhosphor(PhTimer, "TimerIcon");
export const Trash2 = fromPhosphor(PhTrash, "Trash2");
export const Trash2Icon = Trash2;
export const TrendingDownIcon = fromPhosphor(PhTrendDown, "TrendingDownIcon");
export const TrendingUpIcon = fromPhosphor(PhTrendUp, "TrendingUpIcon");
export const TriangleAlertIcon = AlertTriangleIcon;
export const Type = fromPhosphor(PhTextT, "Type");
export const TypeIcon = Type;
export const Undo2Icon = RotateCcw;
export const UnfoldVerticalIcon = fromPhosphor(PhArrowsOutLineVertical, "UnfoldVerticalIcon");
export const UngroupIcon = fromPhosphor(PhStackSimple, "UngroupIcon");
export const Unlink2 = fromPhosphor(PhLinkBreak, "Unlink2");
export const Unlink2Icon = Unlink2;
export const UnplugIcon = Plug2Icon;
export const UploadIcon = fromPhosphor(PhUpload, "UploadIcon");
export const UserCheckIcon = fromPhosphor(PhUserCheck, "UserCheckIcon");
export const UserIcon = fromPhosphor(PhUser, "UserIcon");
export const UserLockIcon = fromPhosphor(PhUserGear, "UserLockIcon");
export const UserPlusIcon = fromPhosphor(PhUserPlus, "UserPlusIcon");
export const UserRoundIcon = UserIcon;
export const UserRoundXIcon = fromPhosphor(PhUserMinus, "UserRoundXIcon");
export const UsersIcon = fromPhosphor(PhUsers, "UsersIcon");
export const Volume2Icon = fromPhosphor(PhSpeakerHigh, "Volume2Icon");
export const VolumeOffIcon = fromPhosphor(PhSpeakerNone, "VolumeOffIcon");
export const VolumeXIcon = fromPhosphor(PhSpeakerSlash, "VolumeXIcon");
export const WifiOffIcon = fromPhosphor(PhWifiSlash, "WifiOffIcon");
export const WorkflowIcon = fromPhosphor(PhFlowArrow, "WorkflowIcon");
export const WrapTextIcon = TextWrapIcon;
export const WrenchIcon = fromPhosphor(PhWrench, "WrenchIcon");
export const X = fromPhosphor(PhX, "X");
export const XCircleIcon = CircleXIcon;
export const XIcon = X;
export const ZapIcon = fromPhosphor(PhLightning, "ZapIcon");
