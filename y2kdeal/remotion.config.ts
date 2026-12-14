import fs from "node:fs";
import { Config } from "@remotion/cli/config";
// Linux/cloud có Chrome sẵn thì dùng; máy Windows thì Remotion tự tải trình duyệt
if (fs.existsSync("/usr/bin/google-chrome")) Config.setBrowserExecutable("/usr/bin/google-chrome");
Config.setVideoImageFormat("jpeg");
