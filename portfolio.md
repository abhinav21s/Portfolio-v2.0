# ABHINAV.SYS — Interactive Operating System Portfolio

## 1. Project Overview

Build a unique, immersive, interactive personal portfolio website inspired by a modern Linux operating system.

Instead of presenting information through a traditional scrolling portfolio, the website should simulate the experience of turning on a computer, booting into a custom operating system, unlocking the system and exploring a fully interactive desktop environment.

Each application within the operating system represents a different section of the portfolio, including personal information, projects, technical skills, professional experience and communication.

The operating system should have its own visual identity, personal logo, wallpapers, animations, application icons and interactive features.

The experience should take inspiration from Ubuntu, GNOME, Arch Linux and Hyprland while maintaining the visual quality of a premium modern website.

The portfolio should not be an exact replica of an existing operating system. It should feel like a custom Linux distribution designed specifically around Abhinav Sharma's engineering identity.

---

## 2. Primary Objectives

- Create a memorable and visually impressive portfolio experience.
- Present professional information through an intuitive operating system interface.
- Make the website interactive without making navigation unnecessarily complicated.
- Demonstrate creativity, engineering ability and attention to detail.
- Maintain a professional appearance suitable for recruiters, engineers and potential employers.
- Make every major interaction feel consistent with an operating system.
- Ensure that visitors can quickly understand how to navigate the portfolio.
- Prioritize meaningful interactions rather than unnecessary visual effects.
- Make the experience responsive across desktop, laptop, tablet and mobile devices.

The operating system should be the experience, while the applications inside it should present information using clean, modern and professional interfaces.

---

## 3. Overall Design Direction

The design should combine:

- Linux-inspired desktop environments.
- Modern minimalist user interfaces.
- Premium typography.
- Subtle infrastructure-inspired visual elements.
- Smooth operating system animations.
- Consistent application window designs.
- Custom branding and iconography.

The website should feel sophisticated, technical and polished rather than looking like a gaming interface or an exaggerated hacker-themed website.

### Avoid

- Excessive neon effects.
- Random glitch animations.
- Matrix-style backgrounds.
- Fake CPU utilization graphs.
- Fake RAM usage statistics.
- CPU core visualizations.
- Unnecessary hardware monitoring dashboards.
- Excessively long loading animations.
- Too many desktop applications.
- Cluttered layouts.
- Complicated navigation.
- Unnecessary sound effects.

---

## 4. Complete User Experience Flow

The complete experience should follow this sequence:

```text
Visitor opens portfolio
          |
          v
Initial Power Screen
          |
          v
Visitor presses Power Button
          |
          v
Operating System Boot Animation
          |
          v
Operating System Lock Screen
          |
          v
Visitor unlocks the system
          |
          v
Interactive Desktop Environment
          |
          +---- System Info
          |
          +---- Project Explorer
          |
          +---- Update History
          |
          +---- Package Manager
          |
          +---- Terminal
          |
          +---- Network Connections
          |
          +---- Settings
```

The entire flow should feel continuous and connected.

Transitions between the power screen, boot screen, lock screen and desktop should feel like different states of the same operating system.

---

## 5. Personal Operating System Branding

Create a custom identity for the operating system.

Working name:

**ABHINAV.SYS**

The name may also be displayed as:

- AbhinavOS
- ABHINAV OS
- abhinav.sys

Use one consistent final name throughout the website.

### Personal Logo

Create a custom personal logo instead of using the Ubuntu, Arch Linux or any existing distribution logo.

The logo should:

- Be minimal and recognizable.
- Represent Abhinav's personal identity.
- Work in both light and dark themes.
- Look appropriate at small and large sizes.
- Have a modern engineering-inspired appearance.
- Avoid excessive graphical complexity.

The logo should appear in:

- Initial power screen.
- Boot animation.
- Lock screen.
- Desktop application launcher.
- System information application.
- Website favicon.
- Optional branded wallpaper.

The operating system can take inspiration from Linux distributions without copying their branding.

---

## 6. Initial Power Screen

When the visitor first opens the portfolio, display a minimal screen representing a computer that has not yet been powered on.

### Visual Appearance

- Full-screen dark background.
- Personal operating system logo.
- Large, elegant power button.
- Subtle ambient lighting around the power button.
- Minimal operating system branding.
- A small instruction indicating how to start.

Example:

```text
             [Personal Logo]

              ABHINAV.SYS

                  ⏻

           Press to power on
```

### Interactions

When the visitor hovers over the power button:

- The button should illuminate slightly.
- A subtle glow should appear.
- The button should respond smoothly to cursor movement.

When clicked:

- The power button should animate.
- The screen should transition into the boot sequence.
- The transition should resemble a computer powering on.

Provide keyboard accessibility so that pressing Enter can also initiate the system.

Include a subtle but clearly accessible option to skip the introduction and directly enter the desktop.

The initial screen should not contain unnecessary portfolio information.

---

## 7. Operating System Boot Sequence

After pressing the power button, display a short, polished boot animation.

The animation should simulate the initialization of the personal operating system.

### Example Boot Messages

```text
Initializing ABHINAV.SYS...

[ OK ] Loading system environment
[ OK ] Mounting project directory
[ OK ] Loading user profile
[ OK ] Initializing communication services
[ OK ] Loading application modules
[ OK ] Starting desktop environment

System ready.
```

These messages are part of the visual theme and should not imply that an actual operating system is being booted.

### Animation Flow

1. The power screen fades out.
2. The personal logo appears.
3. Initialization messages appear sequentially.
4. A subtle loading indicator completes.
5. The logo transitions into the lock screen.

The complete boot sequence should take approximately one to two seconds under normal conditions.

Do not introduce artificial waiting periods simply to make the boot animation longer.

The animation should feel premium, responsive and smooth.

---

## 8. Operating System Lock Screen

After the boot sequence, display a visually impressive lock screen inspired by modern Linux desktop environments.

### Lock Screen Elements

- Full-screen wallpaper.
- Large digital clock.
- Current date.
- Current day of the week.
- Personal operating system logo.
- Guest user profile.
- Unlock instruction.
- Wi-Fi indicator.
- Battery indicator.
- Optional volume indicator.

Example:

```text
                  21:45

            Sunday, December 6


               [User Avatar]

                  Guest

           Click or press Enter
                to unlock
```

The displayed date and time must reflect the visitor's current local date and time.

### Battery Indicator

Display a fully charged battery icon with a value of 100%.

The battery indicator is a decorative representation of the virtual operating system's power state, not a measurement of the visitor's actual device battery.

The battery should appear fully charged and active throughout the desktop experience.

### Unlock Interaction

The visitor should be able to unlock the system by:

- Clicking the unlock button.
- Clicking the guest profile.
- Pressing Enter.
- Swiping upward on supported touch devices.

No password, authentication or account creation should be required.

### Transition

When unlocked:

- The clock and lock screen elements should animate away.
- The wallpaper should transition smoothly into the desktop wallpaper.
- The top system bar should appear.
- Desktop applications should animate into position.
- The desktop dock should appear.

The transition should feel like unlocking a real operating system.

---

## 9. Desktop Environment

The desktop environment is the primary interface of the portfolio.

It should resemble a custom Linux desktop with modern aesthetics and intuitive navigation.

### Desktop Components

```text
+----------------------------------------------------------+
| Logo | Applications | Workspaces | Date & Time | Status  |
+----------------------------------------------------------+
|                                                          |
|  System Info                                             |
|                                                          |
|  Project Explorer             Welcome Widget             |
|                                                          |
|  Update History                                          |
|                                                          |
|  Package Manager                                         |
|                                                          |
|  Terminal                                                |
|                                                          |
|  Network                                                 |
|                                                          |
|                    Application Dock                      |
+----------------------------------------------------------+
```

The layout is illustrative and should be adapted to achieve a visually balanced desktop.

### Desktop Requirements

- Beautiful full-screen wallpaper.
- Minimal desktop shortcuts.
- Top system status bar.
- Application launcher.
- Bottom application dock.
- Small welcome widget.
- Functional application windows.
- Smooth window animations.
- Consistent iconography.
- Responsive layout.

Avoid filling the desktop with unnecessary information.

The wallpaper should remain an important part of the visual experience.

---

## 10. Desktop Wallpaper

The wallpaper should establish the visual identity of the operating system.

### Wallpaper Style

Possible directions include:

- Minimal abstract landscapes.
- Dark mountain silhouettes.
- Abstract geometric shapes.
- Subtle infrastructure-inspired patterns.
- Modern gradient compositions.
- Custom branded wallpapers.
- Atmospheric black and orange compositions.

The default wallpaper should be visually attractive without reducing the readability of desktop icons.

Use subtle movement only where appropriate.

Avoid distracting animated backgrounds.

### Wallpaper Selection

Provide a small collection of approximately three to five wallpapers.

Visitors should be able to change the wallpaper from the Settings application or desktop context menu.

Wallpaper preferences should remain consistent during subsequent visits where local preferences are available.

---

## 11. Top System Bar

The top bar should resemble a modern Linux desktop status bar.

### Left Section

- Personal operating system logo.
- Application launcher.
- Current active application name.
- Workspace controls, if implemented.

### Center Section

- Current time.
- Current date.

### Right Section

- Wi-Fi icon.
- Volume icon.
- Fully charged battery icon.
- Notification indicator.
- Quick settings icon.
- Power menu.

Example:

```text
[Logo] Applications    Workspace 1    Sun 21:45    WiFi Volume Battery Power
```

### Date and Time

The time should update automatically.

Clicking the date and time should open a small calendar panel displaying:

- Current month.
- Current date.
- Current day.
- Current local time.
- Calendar navigation.

### Battery

The virtual system should display:

```text
Battery: 100%
Status: Fully charged
System: Active
```

The battery icon is decorative and should not attempt to access the visitor's real battery information.

### System Status

The system may display a small active or online indicator.

Do not display fake hardware utilization or claim to monitor the visitor's computer.

---

## 12. Application Dock

Create a floating application dock inspired by modern Linux desktop environments.

### Dock Applications

- Application Launcher.
- System Info.
- Project Explorer.
- Update History.
- Package Manager.
- Terminal.
- Network.
- Settings.

### Dock Interactions

- Hover animation.
- Application name tooltip.
- Active application indicator.
- Click to open application.
- Click to focus an existing application.
- Smooth icon scaling.
- Minimized application indicator.

The dock should remain visually clean and should not occupy excessive screen space.

Application icons should be recognizable and accompanied by labels when necessary.

---

## 13. Application Launcher

Clicking the operating system logo or application launcher should open a searchable application menu.

### Launcher Features

- Application icons.
- Application names.
- Short application descriptions.
- Search input.
- Keyboard navigation.
- Quick access to portfolio sections.

Example:

```text
Search applications...

System Info
About me and education

Project Explorer
Explore engineering projects

Update History
Professional experience

Package Manager
Technical skills

Terminal
Interactive command line

Network
Contact and social profiles

Settings
Customize your environment
```

The application launcher should support both application names and conventional portfolio terms.

For example, searching for `experience` should return Update History.

Searching for `skills` should return Package Manager.

---

## 14. Desktop Welcome Widget

Display a small, elegant welcome widget on the desktop.

The widget should introduce Abhinav without occupying too much space.

Example:

```text
Hello, I'm Abhinav Sharma.

Software Developer
Systems Programming | Backend | Web3

Welcome to my personal engineering environment.

Explore the applications to learn more about my work.
```

The widget may contain:

- Name.
- Short professional introduction.
- Primary engineering interests.
- A subtle instruction for exploring the desktop.
- Optional current availability status, only if accurate.

Do not include a resume viewer, resume download button or resume management functionality.

The widget should remain visually lightweight.

---

## 15. Application Window System

Every portfolio section should open inside an application window.

### Window Structure

Each application window should contain:

- Application icon.
- Application name.
- Title bar.
- Minimize button.
- Maximize button.
- Close button.
- Application content area.

### Window Behavior

Visitors should be able to:

- Open applications.
- Close applications.
- Minimize applications.
- Maximize applications.
- Restore minimized applications.
- Move windows on desktop devices.
- Focus an application by clicking it.
- Switch between open applications.

Windows should remain within the visible desktop area.

Opening an already running application should focus its existing window rather than creating unnecessary duplicates.

### Window Animations

Use subtle animations for:

- Opening.
- Closing.
- Minimizing.
- Restoring.
- Maximizing.
- Switching focus.

The animations should feel consistent across all applications.

Do not attempt to recreate every complex window-management feature of a real operating system.

On mobile devices, applications should open as full-screen or nearly full-screen panels.

---

## 16. Application 1 — System Info

### Purpose

Display personal information, professional introduction, education and engineering interests.

This application should take inspiration from the About section found in Linux system settings.

### Application Name

**System Info**

Secondary description:

**About Me**

### Visual Layout

```text
+------------------------------------------------------+
| System Info                                    - □ × |
+------------------------------------------------------+
|                                                      |
| [Profile Photo]       Abhinav Sharma                 |
|                       Software Developer             |
|                                                      |
| ---------------------------------------------------- |
|                                                      |
| About                                                |
| Professional introduction                            |
|                                                      |
| Education                                            |
| Academic information                                 |
|                                                      |
| Engineering Interests                                |
| Systems Programming, Backend, Web3                   |
|                                                      |
| Current Focus                                        |
| Technologies and areas currently being explored      |
|                                                      |
+------------------------------------------------------+
```

### Information to Display

- Name.
- Profile photograph, if available.
- Professional introduction.
- Educational background.
- Engineering interests.
- Current learning focus.
- Professional goals.
- Short personal introduction.

The information should be presented using modern typography, clean spacing and structured sections.

The application should resemble a professional personal information panel rather than a traditional resume.

### Restrictions

Do not include:

- Resume viewer.
- Resume download.
- Resume upload.
- Resume deletion.
- Resume management.
- Separate Documents application.

---

## 17. Application 2 — Project Explorer

### Purpose

Present all personal, professional, academic and open-source projects through a file explorer-inspired interface.

This should be one of the most important applications within the operating system.

### Application Name

**Project Explorer**

Secondary description:

**Projects**

### Initial Project Explorer Layout

```text
+-----------------------------------------------------------+
| Project Explorer                                    - □ × |
+-----------------------------------------------------------+
| ←  →  Home / Projects                         Search      |
+-----------------------------------------------------------+
| Categories        |                                       |
|                   |  [Folder]       [Folder]              |
| All Projects      |  NexusMQ        Project 02            |
| Systems           |                                       |
| Backend           |  [Folder]       [Folder]              |
| Full Stack        |  Project 03     Project 04            |
| Web3              |                                       |
| Other             |                                       |
+-----------------------------------------------------------+
```

### Project Listing

Each project should appear as a folder or modern project tile.

Each tile may contain:

- Project icon.
- Project name.
- Short description.
- Project category.
- Primary technologies.
- Project status, where applicable.

Use consistent icons and layouts.

Do not require every project to have screenshots, architecture diagrams or custom graphics.

### Project Categories

Projects may be categorized into:

- All Projects.
- Systems Programming.
- Backend Engineering.
- Full Stack.
- Blockchain and Web3.
- Open Source.
- Academic or Other Projects.

Only display categories that contain actual projects.

### Search and Filtering

Allow visitors to:

- Search projects by name.
- Search by technology.
- Filter by category.
- Return to all projects.

Keep filtering simple and intuitive.

---

## 18. Individual Project View

When a visitor opens a project, the Project Explorer should transition into a split-panel project view.

### Layout

```text
+-----------------------------------------------------------+
| Project Explorer / Project Name                     - □ × |
+-----------------------------------------------------------+
| ← Back                                                    |
+-----------------------------------------------------------+
| Project Information    | Integrated Browser Preview      |
|                        |                                  |
| Project Name           | ←  →  Refresh   Website URL     |
|                        |                                  |
| Description            | -------------------------------- |
|                        |                                  |
| Technologies           |                                  |
|                        |     Live Project Website         |
| Key Features           |               or                 |
|                        |     Repository Preview           |
| Project Status         |                                  |
|                        |                                  |
| GitHub                 |                                  |
| Live Website           |                                  |
|                        |                                  |
+-----------------------------------------------------------+
```

### Left Panel — Project Information

Display:

- Project name.
- Project description.
- Problem the project addresses.
- Primary technologies.
- Key functionality.
- Project status.
- GitHub repository link, if available.
- Live website link, if available.
- Relevant achievements or measured results, if available.

The description should be concise but informative.

Additional information should only be displayed when it exists.

Do not invent architecture diagrams, screenshots, performance results or project features.

### Right Panel — Project Preview

The right panel should behave like an integrated browser within the Project Explorer.

#### Scenario 1: Project has a live website

Display the live website inside the preview area when embedding is permitted.

The visitor should be able to:

- Interact with the embedded website.
- Refresh the preview.
- View the website URL.
- Open the website in a separate browser tab.
- Switch to repository information if a public repository is available.

#### Scenario 2: Project has no live website but has a GitHub repository

Display a repository preview containing available public information, such as:

- Repository name.
- Repository description.
- README content.
- Primary programming language.
- File and folder structure.
- Repository statistics, where available.
- Link to the actual GitHub repository.

The preview should resemble a lightweight repository browser.

#### Scenario 3: Project has both a website and GitHub repository

Provide two preview options:

```text
[ Live Website ] [ Source Code ]
```

The live website should be the default preview.

#### Scenario 4: Project cannot be embedded

Some websites and GitHub prevent direct embedding inside another website.

If embedding is unavailable:

- Display a clean fallback preview.
- Show the website or repository name.
- Display available project information.
- Provide an obvious button to open the external website.
- Avoid showing a broken or blank preview.

Do not attempt to bypass website security restrictions.

#### Scenario 5: Project has neither a website nor a public repository

Display a structured project information page.

Include available descriptions, features, screenshots or other project information.

The project should still look complete without external links.

### Additional Requirements

- Provide a back button to return to the project listing.
- Allow the preview to expand where appropriate.
- Display loading and error states.
- Keep project descriptions accessible even when previews fail.
- On mobile, place project information above the preview rather than using narrow side-by-side panels.
- Only display actual public project information.

---

## 19. Application 3 — Update History

### Purpose

Present professional experience, internships, engineering milestones and relevant achievements through an operating system update history interface.

Do not use a Git commit graph or Git-inspired experience timeline.

### Application Name

**Update History**

Secondary description:

**Experience**

### Design Inspiration

The application should resemble the update history section of a Linux software center or operating system settings.

Each professional experience represents an update that contributed to the development of the system.

### Example Layout

```text
+------------------------------------------------------+
| Update History                                 - □ × |
+------------------------------------------------------+
|                                                      |
| System development history                           |
|                                                      |
| Latest Updates                                       |
|                                                      |
| [✓] Professional Role                                |
|     Organization                                     |
|     Start Date — End Date                            |
|                                                      |
|     Update details                                   |
|     Responsibilities and contributions               |
|                                                      |
|     Technologies and capabilities                    |
|                                                      |
|     [View Details]                                   |
|                                                      |
| ---------------------------------------------------- |
|                                                      |
| [✓] Previous Professional Role                       |
|     Organization                                     |
|     Employment duration                              |
|                                                      |
+------------------------------------------------------+
```

### Each Experience Entry Should Contain

- Actual professional role.
- Company or organization.
- Employment type.
- Start and end dates.
- Current status, where applicable.
- Responsibilities.
- Contributions.
- Technologies used.
- Relevant achievements.

### Interaction

Experience entries should support expandable details.

Initially display a concise overview.

When expanded, show detailed responsibilities and contributions.

### Status Indicators

Use operating system-inspired statuses such as:

- Installed — completed experience.
- Active — ongoing experience.
- Milestone — completed achievement.

The actual professional role and organization should remain more prominent than the decorative update terminology.

Do not invent employment details or achievements.

---

## 20. Application 4 — Package Manager

### Purpose

Present technical skills through an interface inspired by a Linux package manager or software center.

### Application Name

**Package Manager**

Secondary description:

**Technical Skills**

### Concept

Programming languages, frameworks, databases, tools and technologies are represented as installed packages.

### Example Layout

```text
+------------------------------------------------------+
| Package Manager                                - □ × |
+------------------------------------------------------+
| Search packages...                                   |
|                                                      |
| Categories        | Installed Packages               |
|                   |                                  |
| Languages         | Rust                             |
| Backend           | JavaScript                       |
| Frontend          | TypeScript                       |
| Databases         | PostgreSQL                       |
| Infrastructure    | Linux                            |
| Blockchain        | Git                              |
| Developer Tools   |                                  |
+------------------------------------------------------+
```

### Package Information

Each technology should display:

- Technology icon.
- Technology name.
- Category.
- Short description.
- Relevant usage.
- Related projects, if available.

Clicking a package may open a small detail panel explaining where the technology has been used.

### Categories

- Programming Languages.
- Systems Programming.
- Backend Development.
- Frontend Development.
- Databases.
- Cloud and Infrastructure.
- Blockchain and Web3.
- Developer Tools.

Only include technologies that are actually relevant to the portfolio owner.

### Skill Status

Optional status labels:

- Installed — technology used in projects.
- Exploring — currently learning.
- In use — currently working with.

Avoid misleading proficiency percentages, fake version numbers and exaggerated expertise claims.

The application should remain visually clean and easy to scan.

---

## 21. Application 5 — Interactive Terminal

### Purpose

Create a functional virtual terminal that allows visitors to explore the portfolio through familiar command-line interactions.

The terminal should be one of the signature features of the operating system.

### Application Name

**Terminal**

### Initial Appearance

When opened, display a custom ASCII art greeting.

Example:

```text
 _   _ _____ _     _     ___
| | | | ____| |   | |   / _ \
| |_| |  _| | |   | |  | | | |
|  _  | |___| |___| |__| |_| |
|_| |_|_____|_____|_____\___/

Welcome to ABHINAV.SYS

Built for the curious.
Engineered to be explored.

Type 'help' to discover available commands.

guest@abhinav:~$
```

The ASCII art may display:

- HELLO THERE.
- ABHINAV.
- ABHINAV.SYS.
- The personal operating system logo.

The greeting should be visually attractive and readable.

### Terminal Appearance

- Dark background.
- Monospaced typography.
- Custom prompt.
- Blinking cursor.
- Syntax highlighting where appropriate.
- Scrollable command history.
- Consistent terminal color scheme.

Example prompt:

```text
guest@abhinav:~$
```

### Supported Commands

| Command | Functionality |
|---|---|
| `help` | Display available commands |
| `whoami` | Display personal introduction |
| `about` | Open System Info |
| `projects` | Open Project Explorer |
| `experience` | Open Update History |
| `skills` | Open Package Manager |
| `contact` | Open Network application |
| `settings` | Open Settings |
| `ls` | List virtual files and directories |
| `cd` | Navigate virtual directories |
| `pwd` | Display current virtual directory |
| `cat` | Display virtual file contents |
| `open` | Open a supported application or project |
| `tree` | Display virtual directory structure |
| `clear` | Clear terminal output |
| `history` | Display previous commands |
| `date` | Display current local date and time |
| `neofetch` | Display virtual operating system information |
| `echo` | Display entered text |
| `exit` | Close the terminal |
| `lock` | Return to the lock screen |
| `reboot` | Restart the virtual operating system |
| `shutdown` | Return to the initial power screen |

Commands should produce meaningful output rather than simply displaying decorative messages.

### Virtual Filesystem

Create a small virtual filesystem representing portfolio information.

```text
~
├── about.txt
├── education.txt
├── projects/
│   ├── nexusmq.md
│   └── other-projects.md
├── experience/
│   └── experience.md
├── skills/
│   └── packages.txt
└── contact/
    ├── github.txt
    ├── linkedin.txt
    └── email.txt
```

The actual directory contents should reflect the real portfolio.

### Example Terminal Interaction

```text
guest@abhinav:~$ ls

about.txt
education.txt
projects/
experience/
skills/
contact/

guest@abhinav:~$ cd projects

guest@abhinav:~/projects$ ls

nexusmq.md
other-projects.md

guest@abhinav:~/projects$ cat nexusmq.md

NexusMQ

An asynchronous message broker built in Rust.

Features:
- Topic-based publish-subscribe messaging
- Concurrent TCP connections
- Bounded subscriber queues
- Throughput and latency benchmarking

guest@abhinav:~/projects$ open nexusmq

Opening NexusMQ in Project Explorer...
```

The final command should actually open the corresponding project inside Project Explorer.

### Neofetch Command

The `neofetch` command should display the personal logo using ASCII art alongside virtual system information.

Example:

```text
OS: ABHINAV.SYS
User: Guest
Environment: Personal Engineering Portfolio
Shell: Portfolio Shell
Owner: Abhinav Sharma
Focus: Systems Programming, Backend, Web3
Power: 100%
Status: Active
```

Do not display fake CPU specifications, RAM usage, hardware information or actual device statistics.

### Terminal Usability

Include:

- Tab autocomplete.
- Up and down arrow command history.
- Enter to execute commands.
- Keyboard navigation.
- Command suggestions.
- Clickable suggested commands.
- Helpful error messages.
- Case-sensitive or consistently documented command behavior.
- Support for basic quoted arguments where necessary.

Example error:

```text
Command not found: project

Did you mean 'projects'?

Type 'help' for available commands.
```

### Terminal Security

The terminal must be a simulated portfolio shell.

It must not:

- Execute real operating system commands.
- Access the visitor's filesystem.
- Execute arbitrary scripts.
- Access private environment variables.
- Provide access to a real server shell.
- Allow arbitrary external command execution.

All supported commands should operate only on predefined portfolio functionality and public information.

---

## 22. Application 6 — Network and Communication

### Purpose

Present contact information and social profiles through an operating system-inspired network interface.

### Application Name

**Network**

Secondary description:

**Let's Connect**

This application should be accessible from:

- Desktop shortcut.
- Application launcher.
- Application dock.
- Top bar Wi-Fi icon.
- Terminal commands.

### Wi-Fi Contact Concept

Instead of displaying conventional social media buttons, represent communication channels as available Wi-Fi networks.

### Example Network Menu

```text
+--------------------------------------+
| Network Connections                  |
|                                      |
| Wi-Fi                         ON     |
|                                      |
| Available Networks                   |
|                                      |
| [WiFi] Abhinav-GitHub                |
|        Source code and projects      |
|                                      |
| [WiFi] Abhinav-LinkedIn              |
|        Professional network          |
|                                      |
| [WiFi] Abhinav-Mail                  |
|        Direct communication          |
|                                      |
+--------------------------------------+
```

These networks are virtual contact options and do not represent actual nearby wireless networks.

### GitHub Interaction

When the visitor selects `Abhinav-GitHub`, display a connection dialog.

```text
Connect to Abhinav-GitHub?

Explore public repositories, source code
and open-source contributions.

[Cancel] [Connect]
```

Clicking Connect should open the actual GitHub profile.

### LinkedIn Interaction

When the visitor selects `Abhinav-LinkedIn`, display:

```text
Connect to Abhinav-LinkedIn?

Explore professional experience and
establish a professional connection.

[Cancel] [Connect]
```

Clicking Connect should open the actual LinkedIn profile.

### Email Interaction

When the visitor selects `Abhinav-Mail`, display a communication dialog.

```text
Establish communication

Recipient: Abhinav Sharma

Subject:
[                                  ]

Message:
[                                  ]
[                                  ]

[Cancel] [Open Email]
```

The visitor should be able to:

- View the public contact email address.
- Copy the email address.
- Enter an optional subject.
- Enter an optional message.
- Open their default email application.

Do not claim that an email has been sent unless an actual email delivery mechanism confirms it.

### Network Connection Animation

When a visitor selects Connect:

- Display a short connecting animation.
- Show a successful virtual connection state.
- Open the corresponding external destination.

Example:

```text
Establishing connection...
Connection ready.
```

Do not introduce unnecessary delays.

### Network Application

The full Network application should provide a clearer, more detailed contact interface than the compact top-bar Wi-Fi menu.

Visitors should not need to discover the Wi-Fi feature to find contact information.

---

## 23. Application 7 — Settings

### Purpose

Allow visitors to personalize their virtual operating system environment.

### Application Name

**Settings**

### Settings Categories

```text
Settings
├── Appearance
├── Wallpaper
├── Sound
├── Date & Time
├── Accessibility
└── About This System
```

### Appearance

Allow visitors to select:

- Dark mode.
- Light mode.
- System preference, where appropriate.

Dark mode should be the default visual identity unless another theme is selected.

### Wallpaper

Display available wallpapers with preview thumbnails.

Selecting a wallpaper should immediately update the desktop background.

### Sound

Provide controls for optional operating system sound effects.

Examples:

- Startup sound.
- Notification sound.
- Application interaction sound.

Sound effects should be disabled by default.

Visitors should be able to enable or disable them.

The volume control should only affect sounds generated by the portfolio.

It must not claim to control the visitor's actual device volume.

### Date and Time

Allow visitors to choose:

- 12-hour clock.
- 24-hour clock.
- Date display preferences.

The system should use the visitor's local time zone by default.

### Accessibility

Provide options for:

- Reduced motion.
- Increased text size, if supported.
- Reduced transparency.
- Improved contrast, if needed.

Respect the visitor's existing reduced-motion preferences.

### About This System

Display:

- Operating system name.
- Personal logo.
- Portfolio owner.
- Description of the virtual operating system.
- Current portfolio version, if maintained.
- Credits, where applicable.

This section should describe the portfolio environment rather than duplicate the personal information application.

---

## 24. Quick Settings Panel

Clicking the status icons in the top system bar should open a compact quick settings panel.

### Example

```text
+----------------------------------+
| Quick Settings                   |
|                                  |
| [Wi-Fi]       [Sound]            |
| [Dark Mode]   [Notifications]    |
|                                  |
| Volume     ━━━━━━━○────          |
|                                  |
| Battery                          |
| 100% — Fully charged             |
|                                  |
| [Settings]            [Power]    |
+----------------------------------+
```

### Functional Controls

- Wi-Fi contact menu.
- Sound toggle.
- Portfolio sound volume.
- Theme toggle.
- Notification access.
- Settings shortcut.
- Power menu.

The battery indicator should remain decorative.

Do not include nonfunctional controls merely to make the interface look more realistic.

Every interactive control should have a meaningful purpose within the portfolio.

---

## 25. Power Menu

Clicking the power icon should display an operating system-inspired power menu.

### Available Actions

- Lock.
- Restart.
- Shut Down.

### Lock

Return the visitor to the lock screen.

Preserve open applications and desktop state.

### Restart

Restart the virtual operating system experience.

Replay the short boot sequence and return to the lock screen.

Reset open application windows while preserving appearance preferences.

### Shut Down

Return to the initial power screen.

Display a short shutdown animation.

The visitor should be able to power the system on again.

These actions must affect only the portfolio website and never the visitor's actual computer.

---

## 26. Notification System

Implement a small notification system inspired by desktop operating systems.

### Example Welcome Notification

```text
Welcome to ABHINAV.SYS

Explore the desktop applications or open
Terminal and type 'help' to get started.
```

### Other Notifications

- Wallpaper updated.
- Theme changed.
- Application opened, only where useful.
- Contact link ready.
- Invalid operation.
- Virtual system restarted.

Notifications should be:

- Small.
- Nonintrusive.
- Dismissible.
- Consistent with the operating system design.

Avoid displaying notifications for every minor interaction.

---

## 27. Desktop Context Menu

Right-clicking an empty area of the desktop may open a custom context menu.

### Available Actions

```text
Open Terminal
Open Project Explorer
Change Wallpaper
Appearance Settings
System Info
```

The context menu should appear near the cursor and remain within the visible screen area.

Do not disable the browser's normal context menu across the entire website.

The custom context menu should only apply to the relevant desktop area.

---

## 28. Keyboard Shortcuts

Support intuitive keyboard shortcuts where they do not conflict with essential browser or operating system shortcuts.

Suggested shortcuts:

| Shortcut | Action |
|---|---|
| Enter | Power on or unlock when relevant |
| Ctrl + K | Open application launcher |
| Ctrl + Backtick | Open terminal |
| Escape | Close active menus or dialogs |
| Arrow keys | Navigate application launcher |
| Tab | Navigate interactive elements |

Additional shortcuts may be introduced if they are genuinely useful.

Display keyboard shortcuts inside the application launcher, terminal help or Settings.

All functionality must also remain accessible through mouse and touch interactions.

---

## 29. Visual Design System

### Default Color Palette

Use a premium dark theme with restrained orange accents.

| Element | Suggested Color |
|---|---|
| Main background | `#0D0E12` |
| Window background | `#1B1D23` |
| Secondary surface | `#24262D` |
| Primary text | `#F5F5F5` |
| Secondary text | `#A3A3A3` |
| Muted text | `#71717A` |
| Primary accent | `#F97316` |
| Success indicator | `#22C55E` |
| Error indicator | `#EF4444` |

These colors are a suggested starting point and may be refined to complement the personal logo and wallpaper.

### Typography

Use:

- Modern, readable typography for the operating system interface.
- Strong typography for headings.
- Monospaced typography for terminal content.
- Consistent font sizes and spacing.
- Clear visual hierarchy.

### Application Icons

Use a consistent icon family.

Suggested representations:

| Application | Icon Concept |
|---|---|
| System Info | User or information |
| Project Explorer | Folder |
| Update History | History or software update |
| Package Manager | Package or software center |
| Terminal | Command prompt |
| Network | Wi-Fi or connection |
| Settings | Gear |
| Application Launcher | Personal OS logo |

Icons should have consistent stroke widths, proportions and visual styles.

### Window Appearance

- Rounded corners.
- Subtle borders.
- Soft shadows.
- Restrained transparency.
- Clear title bars.
- Consistent spacing.
- Smooth focus transitions.

Do not use excessive glass effects that reduce text readability.

---

## 30. Animation and Interaction Guidelines

Animations should be an important part of the experience, but they should not interfere with usability.

### Major Animations

- Power button activation.
- Boot logo animation.
- Boot message transitions.
- Lock screen appearance.
- Unlock transition.
- Desktop appearance.
- Application opening.
- Application closing.
- Window minimizing.
- Window maximizing.
- Dock hover effects.
- Network connection animation.
- Wallpaper transitions.
- Theme transitions.
- Shutdown animation.

### Animation Principles

- Keep animations smooth and responsive.
- Maintain consistent timing and movement.
- Use subtle easing.
- Avoid excessive bouncing.
- Avoid unnecessary delays.
- Avoid animating every element simultaneously.
- Respect reduced-motion preferences.
- Maintain responsiveness during animations.

The operating system should feel alive without feeling slow.

---

## 31. Mobile and Tablet Experience

The mobile experience should not be a compressed version of the desktop.

Instead, adapt the operating system concept into a touch-friendly interface inspired by mobile operating systems.

### Mobile Flow

```text
Power Screen
     |
Boot Animation
     |
Lock Screen
     |
Swipe or Tap to Unlock
     |
Mobile Application Launcher
     |
Full-Screen Applications
```

### Mobile Desktop

Display:

- Wallpaper.
- Compact status bar.
- Date and time.
- Battery at 100%.
- Wi-Fi contact shortcut.
- Application grid.
- Compact welcome information.

### Mobile Applications

Applications should open as full-screen panels.

Do not require visitors to:

- Drag windows.
- Resize windows.
- Use tiny desktop controls.
- Hover over elements.
- Enter terminal commands to navigate.

### Mobile Project Explorer

Display:

1. Project listing.
2. Selected project information.
3. Website or repository preview.
4. External links.

Use a vertical layout instead of forcing a desktop split-panel view.

### Mobile Terminal

The terminal should support:

- Touch-friendly command suggestions.
- Visible command input.
- Scrollable output.
- Mobile keyboard interaction.
- Easy access to the help command.

---

## 32. Navigation and Recruiter Experience

The portfolio should be creative without making important information difficult to find.

Visitors should immediately understand that desktop applications contain portfolio sections.

### Navigation Requirements

- Clearly named desktop icons.
- Conventional portfolio descriptions beneath application names.
- Visible application launcher.
- Searchable applications.
- Accessible contact information.
- Simple project navigation.
- Direct access to professional experience.
- Clear back and close controls.
- Optional terminal navigation.
- Ability to skip the boot experience.

### Direct Section Access

Support direct links to important sections where possible.

For example:

```text
/projects
/experience
/skills
/about
/contact
```

Opening a direct section link should enter the desktop environment and open the relevant application without forcing the visitor through the entire boot sequence.

Browser back and forward navigation should behave predictably.

Visitors should not lose their place unnecessarily when navigating between applications.

The terminal should enhance navigation, not replace normal navigation.

---

## 33. Session State and Preferences

The operating system should remember relevant user preferences where appropriate.

### Preferences to Preserve

- Selected theme.
- Selected wallpaper.
- Sound preference.
- Volume preference.
- Clock format.
- Accessibility preferences.

### Session Information

During the current browsing session, preserve:

- Whether the system has already booted.
- Current active application.
- Open application windows.
- Minimized application windows.
- Terminal command history.
- Current virtual directory.

Refreshing the website should not unnecessarily force the visitor to repeat the complete introductory sequence.

Provide an explicit restart or shutdown option for visitors who want to experience the boot sequence again.

Do not collect unnecessary personal information.

---

## 34. Loading, Empty and Error States

Every application should handle unavailable information gracefully.

### Examples

If a project website cannot be loaded:

```text
Preview unavailable.

This website does not support embedded viewing.

[Open Website]
```

If a repository is unavailable:

```text
Repository preview unavailable.

You can still view the project description
and available project information.
```

If a search returns no results:

```text
No matching projects found.

Try another search or clear the filters.
```

If an unsupported terminal command is entered:

```text
Command not found.

Type 'help' to view available commands.
```

Avoid blank windows, broken layouts and confusing error messages.

---

## 35. Performance and Quality Requirements

The website should feel fast and responsive.

### Requirements

- Fast initial loading.
- Smooth application transitions.
- Efficient wallpaper loading.
- Optimized visual assets.
- No unnecessary background activity.
- Responsive application windows.
- Minimal layout shifting.
- Graceful handling of slow network connections.
- Load external project previews only when requested.
- Avoid loading every project website simultaneously.
- Maintain usability when external services are unavailable.

The operating system experience should not sacrifice website performance for visual complexity.

---

## 36. Accessibility Requirements

The portfolio should be usable by visitors with different accessibility needs.

### Requirements

- Keyboard-accessible controls.
- Visible focus indicators.
- Meaningful application labels.
- Accessible button descriptions.
- Sufficient color contrast.
- Readable typography.
- Reduced-motion support.
- Touch-friendly controls.
- Logical keyboard navigation.
- Accessible dialogs.
- Screen-reader-friendly content.

Important portfolio information should remain accessible even if decorative animations are disabled.

Do not rely exclusively on icons, colors or animations to communicate important information.

---

## 37. Content Management

Keep portfolio content structured and consistent.

### Personal Information

- Name.
- Introduction.
- Education.
- Engineering interests.
- Current focus.
- Profile image.

### Project Information

- Project name.
- Description.
- Category.
- Technologies.
- Key features.
- Project status.
- Website URL, if available.
- GitHub URL, if available.
- Optional screenshots.
- Optional architecture information.
- Optional verified benchmarks.

### Experience Information

- Role.
- Organization.
- Employment type.
- Start date.
- End date.
- Responsibilities.
- Contributions.
- Technologies.
- Achievements.

### Skills Information

- Technology name.
- Category.
- Description.
- Usage status.
- Related projects.

### Communication Information

- GitHub profile.
- LinkedIn profile.
- Public email address.
- Other relevant professional links, if available.

Reuse the actual content from the existing portfolio where appropriate.

Do not fabricate missing information.

The desktop applications and terminal should use consistent portfolio information so that updates are reflected throughout the experience.

---

## 38. Final Application List

The operating system should contain seven primary applications.

| Application | Purpose |
|---|---|
| System Info | Personal information, education and interests |
| Project Explorer | Projects and interactive previews |
| Update History | Professional experience and achievements |
| Package Manager | Technical skills and technologies |
| Terminal | Interactive command-line navigation |
| Network | Contact information and social profiles |
| Settings | Appearance and environment customization |

Do not create a separate Documents or Resume application.

Do not add resume viewing, downloading, uploading or deletion functionality.

Do not introduce additional applications unless they provide meaningful value to the portfolio.

---

## 39. Implementation Priorities

### Phase 1 — Visual Identity and Foundation

- Personal operating system branding.
- Custom logo.
- Visual design system.
- Power screen.
- Boot sequence.
- Lock screen.
- Desktop environment.
- Wallpaper.
- System status bar.

### Phase 2 — Operating System Interactions

- Application dock.
- Desktop shortcuts.
- Application launcher.
- Application window management.
- Window animations.
- Date and time.
- Decorative battery indicator.
- Quick settings.
- Power menu.

### Phase 3 — Portfolio Applications

- System Info.
- Project Explorer.
- Individual project views.
- Website and repository previews.
- Update History.
- Package Manager.

### Phase 4 — Signature Interactive Features

- Interactive Terminal.
- ASCII art greeting.
- Virtual filesystem.
- Terminal commands.
- Application opening through commands.
- Wi-Fi-inspired communication.
- Network application.
- Contact dialogs.

### Phase 5 — Personalization

- Settings application.
- Theme selection.
- Wallpaper selection.
- Sound controls.
- Notifications.
- Session preferences.
- Desktop context menu.

### Phase 6 — Refinement

- Mobile and tablet experience.
- Accessibility.
- Keyboard navigation.
- Direct section links.
- Loading and error states.
- Performance optimization.
- Animation refinement.
- Consistent visual polish.

---

## 40. Project Completion Criteria

The portfolio should be considered complete when:

- Visitors can power on the virtual operating system.
- The boot animation transitions smoothly into the lock screen.
- The lock screen displays the current local date and time.
- Visitors can unlock the system without authentication.
- The desktop environment is visually polished.
- The system bar displays date, time, Wi-Fi, volume and a fully charged virtual battery.
- All seven primary applications are functional.
- Applications can be opened, closed, minimized and maximized where appropriate.
- Project Explorer displays real project information.
- Live project websites can be previewed when embedding is supported.
- Repository previews are available for relevant public repositories.
- External preview failures are handled gracefully.
- Professional experience is presented through Update History.
- Technical skills are presented through Package Manager.
- The terminal displays ASCII art and supports meaningful commands.
- Terminal commands can open actual portfolio applications.
- The virtual filesystem contains relevant portfolio information.
- Wi-Fi-inspired contact interactions work correctly.
- GitHub, LinkedIn and email destinations use actual public contact information.
- Wallpaper and appearance preferences can be changed.
- Lock, restart and shutdown actions work within the virtual environment.
- The portfolio is responsive on mobile devices.
- Recruiters can access important sections quickly.
- The experience remains accessible without using the terminal.
- No resume application or resume management functionality exists.
- No fake hardware monitoring statistics are displayed.
- All information is accurate and professionally presented.

---

## 41. Final Development Instructions

Act as a senior product designer and software engineer responsible for creating a premium, interactive operating system-inspired portfolio.

The objective is to create an experience that feels like a carefully designed personal Linux distribution while presenting professional information clearly and effectively.

Do not treat this project as a conventional portfolio with an operating system wallpaper placed behind it.

The operating system concept should influence the complete experience, including navigation, applications, interactions, naming, animations, communication and personalization.

At the same time, do not recreate unnecessary operating system functionality simply for realism.

Every feature should contribute to at least one of the following:

- Presenting portfolio information.
- Improving navigation.
- Enhancing the visitor experience.
- Establishing a distinctive visual identity.
- Demonstrating creativity and engineering ability.

Prioritize the following in order:

1. Usability.
2. Visual quality.
3. Professional presentation.
4. Meaningful interactivity.
5. Performance.
6. Consistency.
7. Accessibility.

The final result should feel like a real, polished digital product rather than a collection of unrelated animations and portfolio components.

The visitor should remember the experience of powering on and exploring ABHINAV.SYS while also leaving with a clear understanding of Abhinav Sharma's projects, technical skills, professional experience and engineering interests.

**The operating system is the experience. The portfolio is the purpose.**

the code shoould be written in such a way that i can add, edit or delte the projects details, communication section, all these details and other personal details and experience and others i can edit in the code so that if any change i can do it in the code and it supports withou any change 
Technology	Purpose
React + Vite	Application foundation
TypeScript	Type safety
Tailwind CSS	Styling
Motion (Framer Motion)	Animations and transitions
Zustand	Global OS and window state management
xterm.js	Interactive terminal
Lucide React	System and application icons
React Router	Direct application links
LocalStorage	Theme and wallpaper preferences