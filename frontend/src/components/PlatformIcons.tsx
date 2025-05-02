import AppleIcon from "@mui/icons-material/Apple";
import AndroidIcon from "@mui/icons-material/Android";
import WebIcon from "@mui/icons-material/Web";

export default function PlatformIcons({platforms}: {platforms: string[]}) {
    return (
        <>
        {platforms != null && platforms.includes("iOS") && <AppleIcon fontSize="small" sx={{paddingRight: "5px"}}/>}
                {platforms != null && platforms.includes("Android") && <AndroidIcon fontSize="small" sx={{paddingRight: "5px"}}/>}
                {platforms != null && platforms.includes("Web") && <WebIcon fontSize="small" sx={{paddingRight: "5px"}}/>}</>
    )
}