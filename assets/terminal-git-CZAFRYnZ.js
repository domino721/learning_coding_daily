var e={schema_version:1,track_id:`terminal-git`,lang:`bash`,lessons:[{id:`theory-sh-path`,version:3,concept_id:`sh-path`,title:`Location and paths`,minutes:18,level:`입문`,steps:[{type:`explain`,id:`terminal`,title:`The terminal and your current directory`,body:"A terminal is a window where you control the computer by typing commands. You type a command on one line and press Enter; the shell (the program that reads and runs commands, here bash) runs it and prints the result as text right below. The terminal always remembers one folder as your 'current directory' (working folder), and it starts in your home folder (`~`). `pwd` shows the current directory as a path: an address that starts at the top folder `/` and joins folder names with `/`. The `#` lines at the top of this lesson's code are not run; they are a picture of the starting state.",code:`# ~/
# ├── music/
# └── study/  ← current directory
pwd`,trace:["`# ~/` → the home folder. In this lesson home is `/home/mina` (on macOS it looks like `/Users/yourname`)","`# ├── music/`, `# └── study/` → two folders inside home. A trailing `/` marks a folder","`← current directory` → the commands start in the study folder","`pwd` → the current directory written out from the top `/` → **/home/mina/study**"],output:`/home/mina/study
`,mistake:"Thinking `pwd` shows only the folder name study. `pwd` (print working directory) shows the full path, starting from the top `/`.",in_code:"When an AI says 'run this in the project folder', check with `pwd` that you are in that folder before running the command. From a different location, the same command can behave differently or fail."},{type:`example`,id:`theory-sh-path-ex1`,kind:`choice`,title:`Starting in the photos folder`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/
# └── photos/
#     └── trip/  ← current directory
#         └── day1.jpg
pwd`,output:`/home/mina/photos/trip
`,choices:[`trip`,`/home/mina/photos/trip`,`~/photos/trip`,`/home/mina/photos/trip/day1.jpg`],answer:`/home/mina/photos/trip`,feedback:{trip:`Did you think pwd shows only the name of the current folder?`,"~/photos/trip":`Did you think pwd shortens the home part to ~?`,"/home/mina/photos/trip/day1.jpg":`Did you think pwd adds the files inside the folder to the path?`},explanation:`The ← current directory mark is on the trip folder, so the command starts in trip. pwd joins the top /, home (/home/mina), photos and trip in order and shows /home/mina/photos/trip.`,card:`terminal`},{type:`explain`,id:`cd-ls`,title:`Go in with cd, look with ls`,body:"`cd folder` moves into that folder inside the current directory (change directory). The new location carries over to the next commands, and a successful move prints nothing. `ls` shows the names of the files and folders in the current directory, but not what is inside those folders. Join folder names with `/`, as in `cd study/week1`, to go down several levels at once.",code:`# ~/  ← current directory
# ├── music/
# └── study/
#     ├── plan.md
#     └── week1/
ls
cd study
ls
pwd`,trace:["`ls` → only the names inside home → **music  study**. plan.md inside study is not shown","`cd study` → moves into study inside home. On success it prints nothing","`ls` → the new location carries over, so this time it lists inside study → **plan.md  week1**","`pwd` → **/home/mina/study**"],output:`music  study
plan.md  week1
/home/mina/study
`,mistake:"Thinking the location from `cd` only applies to that line and the next command runs from the starting location. The location stays until you `cd` somewhere else.",in_code:"When an AI writes two lines like '`cd my-project`, then run ...', it is because the location changed by the first line carries over to the next."},{type:`example`,id:`theory-sh-path-ex2`,kind:`choice`,title:`The list after moving in`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# ├── photos/
# │   ├── cat.jpg
# │   └── trip/
# └── todo.txt
cd photos
ls`,output:`cat.jpg  trip
`,choices:[`photos/cat.jpg  photos/trip`,`photos  todo.txt`,`cat.jpg  trip`,`photos`],answer:`cat.jpg  trip`,feedback:{"photos/cat.jpg  photos/trip":`Did you think ls puts the folder path in front of each name?`,"photos  todo.txt":`Did you think ls still shows the names in the starting location (home) after cd?`,photos:`Did you think ls shows the name of the folder you are in?`},explanation:`cd photos changes the current directory to photos, and that carries over to the next line. So ls shows the names inside photos, cat.jpg and trip, without a path.`,card:`cd-ls`},{type:`explain`,id:`hidden`,title:`Hidden entries and options`,body:"Files and folders whose names start with `.` are hidden entries, so `ls` does not list them. Letters starting with `-` after a command change how it works; these are called options. In `ls -a`, `-a` asks to show all entries including hidden ones, and it also lists `.` (the current folder) and `..` (the folder one level up). The sort order of names can vary slightly with system settings.",code:`# ~/blog/  ← current directory
# ├── .draft
# ├── img/
# └── post.md
ls
ls -a`,trace:["`ls` → .draft starts with . so it is hidden → **img  post.md**","`ls -a` → everything, including hidden entries, with `.` and `..` first → **.  ..  .draft  img  post.md**"],output:`img  post.md
.  ..  .draft  img  post.md
`,mistake:"Thinking a file you created was not created because `ls` does not show it. Names starting with `.` are hidden, so you need `ls -a` to see them.",in_code:"Files an AI tells you to create, like `.env` (a secret settings file) or `.venv` (a virtual environment folder), are usually hidden. Use `ls -a` to check them after creating them."},{type:`example`,id:`theory-sh-path-ex3`,kind:`choice`,title:`Hidden file in the game folder`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/game/  ← current directory
# ├── .save
# └── start.sh
ls -a`,output:`.  ..  .save  start.sh
`,choices:[`.  ..  .save  start.sh`,`.  ..  start.sh`,`.save  start.sh`,`start.sh`],answer:`.  ..  .save  start.sh`,feedback:{".  ..  start.sh":`Did you think -a only adds . and .. and still hides hidden files?`,".save  start.sh":`Did you think ls -a leaves out the current folder (.) and the parent folder (..)?`,"start.sh":`Did you think names starting with . stay hidden even with -a?`},explanation:`-a shows every entry including hidden ones, so .save appears. The . (current folder) and .. (parent folder) that every folder has appear too.`,card:`hidden`},{type:`explain`,id:`dots`,title:`Two dots means one level up`,body:"In a path, `.` means the current folder and `..` means the folder one level up. Chain them as in `../..` to go up two levels, one level per `..`. A path written from the current directory like this is a relative path. Give `ls` a path, as in `ls ..`, and it shows that folder's contents without moving. `cd -` does not go up; it goes back to the location you were in just before and prints that path on one line.",code:`# ~/
# └── study/
#     └── week1/  ← current directory
#         └── memo.md
ls ..
cd ../..
pwd
cd -`,trace:["`ls ..` → without moving, shows the contents of study, one level up → **week1**","`cd ../..` → goes up two levels: week1 to study, then study to home","`pwd` → **/home/mina**","`cd -` → goes back to the previous location, week1, and prints its path → **/home/mina/study/week1**"],output:`week1
/home/mina
/home/mina/study/week1
`,mistake:"Reading `../..` as one level up. There are two `..`, so it goes up two levels. Count each `..` in a path separately.",in_code:"In an AI's instructions, `cd ..` means 'one level up' and `cd -` means 'back to where you just were'. `cd -` is handy when you switch between two folders."},{type:`example`,id:`theory-sh-path-ex4`,kind:`choice`,title:`Up two levels`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/
# └── study/
#     └── week1/
#         └── day2/  ← current directory
cd ../..
pwd`,output:`/home/mina/study
`,choices:[`/home/mina/study`,`/home/mina`,`/home/mina/study/week1/day2`,`/home/mina/study/week1`],answer:`/home/mina/study`,feedback:{"/home/mina":`Did you think ../.. jumps all the way to home, however deep you are?`,"/home/mina/study/week1/day2":`Did you think .. means the current folder rather than the parent?`,"/home/mina/study/week1":`Did you think ../.. goes up only one level, like ..?`},explanation:`The first .. goes up from day2 to week1, and the second from week1 to study. So pwd shows /home/mina/study.`,card:`dots`},{type:`explain`,id:`absolute`,title:`Paths that work from anywhere`,body:"A path starting with `/` is an absolute path written from the top folder, so it points to the same place wherever you run it. `~` is short for your home folder, so `~/study` is also the same place from anywhere. A relative path like `study` or `../study` starts from the current directory, so where it points changes when your location changes. If you `cd` into a folder that cannot be found from the current directory, you get a 'No such file or directory' error and your location stays the same.",code:`# ~/
# ├── music/  ← current directory
# └── study/
#     └── week1/
cd study
cd ~/study
pwd
cd /home/mina/study/week1
pwd`,trace:["`cd study` → there is no study inside music, so it fails → **bash: cd: study: No such file or directory**. You stay in music","`cd ~/study` → the path starts from home, so it works from music too","`pwd` → **/home/mina/study**","`cd /home/mina/study/week1` → an absolute path from the top, so it is the same place from anywhere","`pwd` → **/home/mina/study/week1**"],output:`bash: cd: study: No such file or directory
/home/mina/study
/home/mina/study/week1
`,mistake:"Using `cd study` from any folder because it worked in another one. A relative path is looked up inside the current directory, so the same command fails from a different location.",in_code:"When a `cd` command from an AI gives 'No such file or directory', first check which location that path was written for. In instructions that may run from anywhere, paths starting with `~/` or `/` are safer. In zsh, the default macOS shell, the same error looks slightly different, like `cd: no such file or directory: study`, and a few rules in later lessons even give different results. To follow along exactly, type `bash` in the terminal first to switch to bash (type `exit` to go back)."},{type:`example`,id:`theory-sh-path-ex5`,kind:`line`,title:`The move that fails`,prompt:`Choose the line below that prints the No such file or directory error.`,code:`# ~/
# ├── music/
# │   └── jazz/
# └── study/  ← current directory
cd music
cd ~/music
cd jazz
cd ../jazz`,output:`bash: cd: music: No such file or directory
`,choices:[`5`,`6`,`7`,`8`],answer:`5`,check:{type:`prints`,target:`bash: cd: music: No such file or directory`},feedback:{6:`Did you think ~/music is also looked up inside the current directory (study)?`,7:`Did you think the previous move does not carry over, so cd jazz is looked up inside study?`,8:`Did you think that after going up with .. you cannot go back down into a folder in the same path?`},explanation:`Line 5's music is a relative path looked up inside the current directory (study), so it fails. Line 6's ~/music starts from home and succeeds; that location carries over, so line 7 finds jazz. Line 8 goes up from jazz to music and back down into jazz, so it succeeds.`,card:`absolute`},{type:`explain`,id:`cd-home`,title:`Plain cd takes you home`,body:"With no path after `cd`, you go straight back to your home folder from anywhere. It is the same as `cd ~` (where `~` means home), so you do not need to count `..` steps however deep you are. A successful move prints nothing, so check the new location with `pwd`. A `cd` with a missing path does not do nothing: it moves you home, so relative paths after it are looked up from home.",code:`# ~/
# ├── music/
# └── study/
#     └── week1/  ← current directory
cd
pwd
cd study/week1
cd ~
pwd`,trace:["`cd` → no path, so it goes from week1 straight to home. No output","`pwd` → **/home/mina**","`cd study/week1` → from home back into week1","`cd ~` → `~` is home, so this is the same as plain `cd`","`pwd` → **/home/mina**"],output:`/home/mina
/home/mina
`,mistake:"Thinking a `cd` with no path does nothing or goes up one level. It takes you home from any depth, so to see where you are, use `pwd`, not `cd`.",in_code:"When an AI says 'run this from your home folder', a single `cd` line is enough. On the other hand, the command after a plain `cd` runs from home, so check that the path after `cd` was not left out of the instructions."},{type:`example`,id:`theory-sh-path-ex7`,kind:`choice`,title:`A line with only cd`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/
# ├── cafe/
# │   ├── menu/  ← current directory
# │   │   └── tea.txt
# │   └── open.txt
# └── todo.txt
cd
ls`,output:`cafe  todo.txt
`,choices:[`/home/mina/cafe/menu
tea.txt`,`tea.txt`,`menu  open.txt`,`cafe  todo.txt`],answer:`cafe  todo.txt`,feedback:{"/home/mina/cafe/menu\ntea.txt":`Did you think cd with no path shows the current directory instead of moving?`,"tea.txt":`Did you think cd with no path keeps you where you are?`,"menu  open.txt":`Did you think cd with no path goes up one level?`},explanation:`cd with no path goes straight home no matter how deep menu is. So ls shows cafe and todo.txt, which are in home.`,card:`cd-home`},{type:`explain`,id:`home-quote`,title:`~ and $HOME inside quotes`,body:'`echo` prints the text after it as is, so it is a good way to see what the shell turns into what. `~` becomes your home path only outside quotes. `$HOME` is a variable (a value saved under a name) holding your home path: inside double quotes `"…"` it becomes its value, and inside single quotes `\'…\'` it stays as literal text. So when you quote a path, write it like `"$HOME/study"`.',code:`# ~/  ← current directory
echo ~
echo "~"
echo "$HOME"
echo '$HOME'`,trace:["`echo ~` → ~ outside quotes becomes the home path → **/home/mina**",'`echo "~"` → ~ inside quotes is an ordinary character → **~**','`echo "$HOME"` → a variable inside double quotes becomes its value → **/home/mina**',"`echo '$HOME'` → everything inside single quotes stays literal → **$HOME**"],output:`/home/mina
~
/home/mina
$HOME
`,mistake:'Putting ~ inside quotes, as in `cd "~/study"`. The shell looks for a folder literally named ~ and you get \'No such file or directory\'. If you need quotes, write `"$HOME/study"`.',in_code:'In AI-written scripts you often see `$HOME` wrapped in double quotes, as in `cd "$HOME/projects"`. This passes the path as one piece even if a folder name has spaces (the next lesson covers spaces and quotes in more detail).'},{type:`example`,id:`theory-sh-path-ex6`,kind:`choice`,title:`A path in single quotes`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/
# ├── music/
# └── study/  ← current directory
cd '~/music'
pwd`,output:`bash: cd: ~/music: No such file or directory
/home/mina/study
`,choices:[`bash: cd: /home/mina/music: No such file or directory
/home/mina/study`,`/home/mina/music`,`bash: cd: ~/music: No such file or directory
/home/mina/study`,`bash: cd: ~/music: No such file or directory
/home/mina/music`],answer:`bash: cd: ~/music: No such file or directory
/home/mina/study`,feedback:{"bash: cd: /home/mina/music: No such file or directory\n/home/mina/study":`Did you think ~ became the home path and then the folder was not found?`,"/home/mina/music":`Did you think ~ inside single quotes also becomes the home path?`,"bash: cd: ~/music: No such file or directory\n/home/mina/music":`Did you think a failed cd still moves you to that folder?`},explanation:`~ inside quotes does not become home, so cd looks for a folder named ~ and fails. A failed cd does not change the location, so pwd shows the starting location, /home/mina/study.`,card:`home-quote`},{type:`summary`,points:["The terminal remembers a current directory (working folder), and `pwd` shows it as a full path starting from the top `/`.","The location changed by `cd folder` carries over to the next commands, and `ls` shows only the names inside the current directory or the folder you give it.","See hidden entries starting with `.` with `ls -a`, which also lists `.` (current folder) and `..` (one level up).","Each `..` goes up one level, and `cd -` goes back to the previous location and prints its path.","Paths starting with `/` or `~` mean the same from anywhere, while a relative path's meaning depends on the current directory.","`~` becomes home only outside quotes; `$HOME` expands inside double quotes but stays literal inside single quotes.","`cd` with no path goes home from anywhere (same as `cd ~`)."]}],covers:{"sh-path-01":[`terminal`,`cd-ls`],"sh-path-02":[`hidden`],"sh-path-03":[`dots`,`absolute`],"sh-path-04":[`dots`,`cd-ls`],"sh-path-05":[`absolute`,`dots`],"sh-path-06":[`dots`],"sh-path-07":[`home-quote`,`absolute`],"sh-path-08":[`dots`,`cd-ls`],"sh-path-09":[`absolute`,`dots`,`home-quote`],"sh-path-10":[`cd-ls`,`dots`,`terminal`],"sh-path-11":[`hidden`,`cd-ls`],"sh-path-12":[`cd-home`,`cd-ls`],"sh-path-13":[`cd-ls`,`dots`],"sh-path-14":[`cd-ls`,`dots`]}},{id:`theory-sh-words`,version:3,concept_id:`sh-words`,title:`Spaces, quotes and *`,minutes:20,level:`입문`,steps:[{type:`explain`,id:`words`,title:`The shell splits a line into words`,body:"Before running a command line, the shell splits it into words at the spaces. The first word is the command to run, and the rest are arguments (values the command receives). Several spaces in a row only separate words and then disappear, but a quoted part stays one word even if it has spaces, and the shell removes the quotes themselves before passing it on. `printf '[%s]\\n' …` wraps each argument it gets in `[ ]`, one per line, so it is a good way to see how the words were split.",code:`# ~/  ← current directory
printf '[%s]\\n' buy some milk
printf '[%s]\\n' "buy some" milk
echo buy   some milk
echo "buy   some milk"`,trace:["`printf '[%s]\\n' buy some milk` → three arguments split at the spaces → **[buy]**, **[some]**, **[milk]**",`\`printf '[%s]\\n' "buy some" milk\` → the quotes keep buy some together as one argument → **[buy some]**, **[milk]**`,"`echo buy   some milk` (a line with several spaces) → the extra spaces vanish and echo joins the three words with one space each → **buy some milk**",'`echo "buy   some milk"` → the quotes pass the spaces too as part of one word, so they stay, as in the last line of the output'],output:`[buy]
[some]
[milk]
[buy some]
[milk]
buy some milk
buy   some milk
`,compare:`exact`,mistake:'Deleting quotes from an AI\'s command because they look unnecessary. Remove the quotes from `"monthly report"` and it becomes two words, monthly and report, and runs of spaces shrink to one.',in_code:'A value with spaces in an AI\'s command, like `git commit -m "Fix home screen"`, is wrapped in quotes. The quotes are what pass the whole Fix home screen as one argument.'},{type:`example`,id:`theory-sh-words-ex1`,kind:`choice`,title:`Counting grouped words`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
printf '[%s]\\n' "morning run" evening reading`,output:`[morning run]
[evening]
[reading]
`,choices:[`["morning run"]
[evening]
[reading]`,`[morning run]
[evening reading]`,`[morning]
[run]
[evening]
[reading]`,`[morning run]
[evening]
[reading]`],answer:`[morning run]
[evening]
[reading]`,feedback:{'["morning run"]\n[evening]\n[reading]':`Did you think the shell passes the quotes along instead of removing them?`,"[morning run]\n[evening reading]":`Did you think the words after the quotes are grouped into one too?`,"[morning]\n[run]\n[evening]\n[reading]":`Did you think spaces inside quotes also split words?`},explanation:`The quoted morning run is one argument, and evening and reading outside the quotes are split at the space into separate arguments. The shell removes the quotes before passing them, so they do not show inside [ ].`,card:`words`},{type:`explain`,id:`space-names`,title:`Files with spaces in their names`,body:"`cat file` prints a file's contents to the screen. If a file name has a space and you write it without quotes, the shell splits the name into two words and `cat` looks for two files. Neither exists, so each piece gets a 'No such file or directory' error. Wrap the name in `\"…\"` or put `\\` before the space to pass it as one name. Other commands that take file names, like `cp` (copy) and `mv` (move or rename), follow the same rule (next lesson).",code:`# ~/recipe/  ← current directory
# └── kimchi stew.txt
# kimchi stew.txt contents:
#   pork 200g
cat kimchi stew.txt
cat "kimchi stew.txt"
cat kimchi\\ stew.txt`,trace:["the line under `# kimchi stew.txt contents:` → what that file holds. This file has one line, pork 200g","`cat kimchi stew.txt` → split into two names, kimchi and stew.txt → **cat: kimchi: No such file or directory**, **cat: stew.txt: No such file or directory**",'`cat "kimchi stew.txt"` → passed as one name → **pork 200g**',"`cat kimchi\\ stew.txt` → the space right after `\\` becomes an ordinary character, so the result is the same → **pork 200g**"],output:`cat: kimchi: No such file or directory
cat: stew.txt: No such file or directory
pork 200g
pork 200g
`,mistake:`Seeing kimchi in the error message and concluding only that the file does not exist. A name that looks cut off is a sign that it was split at a space.`,in_code:'When you use an AI\'s command on your own file whose name has a space, wrap it in quotes, as in `"My Report.txt"`. If you type the start of a name in the terminal and press Tab, the shell completes it for you, adding the `\\` as in `My\\ Report.txt`.'},{type:`example`,id:`theory-sh-words-ex2`,kind:`line`,title:`Opening the lyrics file`,prompt:`Choose the line below that prints verse one.`,code:`# ~/music/  ← current directory
# └── my song.txt
# my song.txt contents:
#   verse one
cat my song.txt
cat "my" "song.txt"
cat 'my song.txt'
cat my\\song.txt`,output:`cat: my: No such file or directory
cat: song.txt: No such file or directory
cat: my: No such file or directory
cat: song.txt: No such file or directory
verse one
cat: mysong.txt: No such file or directory
`,choices:[`5`,`6`,`7`,`8`],answer:`7`,check:{type:`prints`,target:`verse one`},feedback:{5:`Did you think cat joins the pieces split at the space back into one name?`,6:`Did you think quoting each word separately still groups them into one name?`,8:`Did you think a \\ in place of the space still makes a name with a space?`},explanation:`On line 7 the single quotes keep my song.txt together as one name. Lines 5 and 6 become two names, my and song.txt, and the \\ on line 8 only makes the next character s ordinary, so it looks for mysong.txt.`,card:`space-names`},{type:`explain`,id:`glob`,title:`* turns into names before the command runs`,body:"`*` is a wildcard (a pattern character that matches many names) meaning 'any characters, any number of them'. Before running the command, the shell replaces a pattern like `*.md` with the matching file names in the current directory and passes them to the command in name order (`*` does not match hidden entries starting with `.`). Put letters in front, as in `b*`, to pick every name starting with b. A quoted `\"*.md\"` is not replaced; it is passed as literal text. Give `mv` several names, as in `mv x.log y.log old/`, and it moves them all into the last folder (next lesson); `mv *.log old/` simply has the shell build that list of names for you.",code:`# ~/notes/  ← current directory
# ├── book.md
# ├── bus.txt
# └── cafe.md
echo *.md
echo b*
echo "*.md"`,trace:["`echo *.md` → before running, it becomes the names ending in .md → **book.md cafe.md**","`echo b*` → every name starting with b, whatever the extension → **book.md bus.txt**",'`echo "*.md"` → inside quotes, so it is not replaced → `*.md`'],output:`book.md cafe.md
book.md bus.txt
*.md
`,mistake:"Thinking `b*` picks only .md files starting with b. `*` matches any characters, including the dot and the extension, so it picks bus.txt too.",in_code:"A command an AI gives, like `rm *.tmp` (`rm` deletes files, next lesson), expands into names in the current directory the moment it runs. `./a.tmp`, with `./` (the current folder) in front, is the same file as `a.tmp`. Print the same pattern first with `echo *.tmp` to preview the targets."},{type:`example`,id:`theory-sh-words-ex3`,kind:`choice`,title:`Only the cat photos`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/pics/  ← current directory
# ├── cat1.png
# ├── cat2.jpg
# └── dog.png
echo cat*.png`,output:`cat1.png
`,choices:[`cat1.png cat2.jpg`,`cat1.png dog.png`,`cat*.png`,`cat1.png`],answer:`cat1.png`,feedback:{"cat1.png cat2.jpg":`Did you think cat*.png picks anything starting with cat, whatever the extension?`,"cat1.png dog.png":`Did you think it looks only at the trailing .png and picks every .png file?`,"cat*.png":`Did you think echo shows the pattern as literal text even without quotes?`},explanation:`cat*.png matches only names that start with cat and end with .png. cat2.jpg has a different ending and dog.png a different start, so it becomes just cat1.png.`,card:`glob`},{type:`explain`,id:`brace`,title:`Braces expand into several words`,body:"List items separated by commas inside braces, as in `{a,b}`, and the shell makes that many words before running the command. `day{1,2}` becomes the two words `day1 day2`, in the order written. Unlike `*`, it does not check whether files with those names exist; it only builds text, and braces inside quotes do not expand. `mkdir -p` creates a folder and also creates any missing folders along the way.",code:`# ~/trip/  ← current directory
echo day{1,2,3}
echo photo{,.bak}
mkdir -p pics/{sea,mountain}
ls pics`,trace:["`echo day{1,2,3}` → expands into three words → **day1 day2 day3**","`echo photo{,.bak}` → the part before the comma is empty, so it makes two: one with nothing added and one with .bak added → **photo photo.bak**","`mkdir -p pics/{sea,mountain}` → becomes two words, pics/sea and pics/mountain, and also creates pics, which did not exist","`ls pics` → **mountain  sea**"],output:`day1 day2 day3
photo photo.bak
mountain  sea
`,mistake:'Wrapping it in quotes, as in `mkdir -p "pics/{sea,mountain}"`. It does not expand, so you get one folder whose name literally contains the braces and comma.',in_code:"`cp config.yaml{,.bak}` from an AI is the same as `cp config.yaml config.yaml.bak`: a short way to make a copy next to the original (`cp` is in the next lesson)."},{type:`example`,id:`theory-sh-words-ex4`,kind:`choice`,title:`Files that exist and files that don't`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/box/  ← current directory
# └── red.css
echo {red,blue}.css
echo *.css`,output:`red.css blue.css
red.css
`,choices:[`red.css
red.css`,`blue.css red.css
red.css`,`{red,blue}.css
red.css`,`red.css blue.css
red.css`],answer:`red.css blue.css
red.css`,feedback:{"red.css\nred.css":`Did you think braces, like *, keep only names of files that exist?`,"blue.css red.css\nred.css":`Did you think the words made by braces are sorted by name, like *?`,"{red,blue}.css\nred.css":`Did you think braces come out as literal text even without quotes?`},explanation:`Braces build red.css and blue.css in the order written without checking whether the files exist. *.css matches only files that exist, so it becomes just red.css.`,card:`brace`},{type:`explain`,id:`glob-empty`,title:`* matches nothing too; braces need no spaces`,body:"'Any characters, any number of them' for `*` includes zero characters. So `memo*.md` matches not only memos.md but also memo.md, with nothing in the `*` spot. Braces expand only when there are no spaces around the commas. Put an unquoted space in, as in `{mon, tue}`, and the shell first splits at the space into `{mon,` and `tue}`; neither has matching braces, so both are passed as literal text.",code:`# ~/notes/  ← current directory
# ├── memo.md
# ├── memos.md
# └── plan.md
echo memo*.md
printf '[%s]\\n' {mon,tue}.md
printf '[%s]\\n' {mon, tue}.md`,trace:["`echo memo*.md` → memo.md, with nothing in the `*` spot, matches too → **memo.md memos.md**. plan.md does not start with memo, so it is left out","`printf '[%s]\\n' {mon,tue}.md` → braces without spaces expand into two words → **[mon.md]**, **[tue.md]**","`printf '[%s]\\n' {mon, tue}.md` → the shell first splits at the space into `{mon,` and `tue}.md`, and braces without a matching pair do not expand → **[{mon,]**, **[tue}.md]**"],output:`memo.md memos.md
[mon.md]
[tue.md]
[{mon,]
[tue}.md]
`,mistake:"Thinking `memo*.md` picks only names with more characters after memo. `*` also matches an empty spot, so it picks memo.md too.",in_code:"In an AI's `mkdir -p app/{css,js}`, there is no space after the comma inside the braces. Add a space to make it look nicer, `{css, js}`, and you get two odd folders: `{css,` inside app and `js}` in the current directory."},{type:`example`,id:`theory-sh-words-ex7`,kind:`choice`,title:`Picking photo names`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/pics/  ← current directory
# ├── myphoto.png
# ├── photo.png
# └── photos.png
echo photo*.png`,output:`photo.png photos.png
`,choices:[`photo.png photos.png`,`myphoto.png photo.png photos.png`,`photos.png`],answer:`photo.png photos.png`,feedback:{"myphoto.png photo.png photos.png":`Did you think a name matches as long as photo appears somewhere in it?`,"photos.png":`Did you think the * spot needs at least one character to match?`},explanation:`photo*.png matches names that start with photo and end with .png, and the * spot may be empty. So photo.png and photos.png match, and myphoto.png is left out because it does not start with photo.`,card:`glob-empty`},{type:`explain`,id:`var-split`,title:`Wrap variables in double quotes`,body:'Write `name=value` to store a value in a variable, and `$name` to use it. `$doc` inside double quotes also becomes its value. But an unquoted `$doc` becomes its value and is then split into words again at the spaces. So pass file names that might have spaces wrapped in double quotes, as in `"$doc"`.',code:`# ~/memo/  ← current directory
# └── my list.txt
# my list.txt contents:
#   milk
doc="my list.txt"
echo "file: $doc"
cat $doc
cat "$doc"`,trace:['`doc="my list.txt"` → stores the whole name, space included, in doc. No output','`echo "file: $doc"` → $doc inside double quotes becomes its value → **file: my list.txt**',"`cat $doc` → after becoming its value, it is split again at the space into two names, my and list.txt → two error lines",'`cat "$doc"` → passed as one name → **milk**'],output:`file: my list.txt
cat: my: No such file or directory
cat: list.txt: No such file or directory
milk
`,mistake:"Thinking `cat $doc` is one name because you used quotes when storing it. The quotes at storing time are used up then; you have to quote again when you use it.",in_code:'In AI-written scripts you often see every variable wrapped in double quotes, as in `cp "$src" "$dst"`. It is a habit that keeps a name with spaces passed as one name.'},{type:`example`,id:`theory-sh-words-ex5`,kind:`line`,title:`Two weekdays`,prompt:`Choose the line below that prints the single line [Mon Tue].`,code:`# ~/  ← current directory
day="Mon Tue"
printf '[%s]\\n' $day
printf '[%s]\\n' "$day"
printf '[%s]\\n' '$day'`,output:`[Mon]
[Tue]
[Mon Tue]
[$day]
`,choices:[`3`,`4`,`5`],answer:`4`,check:{type:`prints`,target:`[Mon Tue]`},feedback:{3:`Did you think an unquoted $day is passed as one word, just as it was stored?`,5:`Did you think $day inside single quotes also becomes its value?`},explanation:`On line 3, $day becomes its value and is split at the space into two lines, [Mon] and [Tue]. Line 5 is inside single quotes, so it prints [$day]; only line 4, wrapped in double quotes, prints [Mon Tue].`,card:`var-split`},{type:`explain`,id:`var-glob`,title:`Newlines and * in unquoted variables`,body:'An unquoted `$name` in an argument position becomes its value and is then split into words not only at spaces but also at newlines. If a resulting word contains `*`, the shell expands that word again into file names in the current directory (if nothing matches, it stays as literal text). So even if you stored it with quotes, as in `pat="*.txt"`, an unquoted `$pat` becomes a list of files; write `"$pat"` to pass the literal text `*.txt`. A line break inside quotes becomes part of the value.',code:`# ~/box/  ← current directory
# ├── a.txt
# └── b.txt
two="x y
z"
printf '[%s]\\n' $two
pat="*.txt"
printf '[%s]\\n' "$pat" $pat`,trace:['`two="x y` → the quote is not closed yet, so it continues onto the next line','`z"` → the quote closes, and two holds x y, a newline and z. No output',"`printf '[%s]\\n' $two` → split at both the space and the newline → **[x]**, **[y]**, **[z]**",'`pat="*.txt"` → inside quotes, so the literal text `*.txt` is stored',`\`printf '[%s]\\n' "$pat" $pat\` → the quoted one stays literal, **[*.txt]**; the unquoted one expands again into **[a.txt]**, **[b.txt]**`],output:`[x]
[y]
[z]
[*.txt]
[a.txt]
[b.txt]
`,mistake:"Thinking `$pat` passes the literal `*.txt` because you quoted it when storing it. The quotes at storing time vanish then, so if you do not quote it when using it, it is split again and `*` expands too.",in_code:'Variables holding a command\'s output (see the lesson on using command output) often contain newlines, so used without quotes they split into separate arguments at every line and space. When it must pass as one value, wrap it, as in `"$file"`, so values with spaces, newlines or `*` pass through unchanged.'},{type:`example`,id:`theory-sh-words-ex8`,kind:`choice`,title:`A stored pattern`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/img/  ← current directory
# ├── a.png
# ├── b.png
# └── c.jpg
kind="*.png"
echo "find: $kind"
echo $kind`,output:`find: *.png
a.png b.png
`,choices:[`find: $kind
a.png b.png`,`find: *.png
a.png b.png`,`find: a.png b.png
a.png b.png`,`find: *.png
*.png`],answer:`find: *.png
a.png b.png`,feedback:{"find: $kind\na.png b.png":`Did you think $kind inside double quotes does not become its value?`,"find: a.png b.png\na.png b.png":`Did you think a * from a variable used inside double quotes also expands into file names?`,"find: *.png\n*.png":`Did you think a * stored in a variable does not expand even when used without quotes?`},explanation:`$kind inside double quotes only becomes its value, *.png, and prints as literal text. The unquoted $kind becomes its value and then *.png expands again into a.png and b.png.`,card:`var-glob`},{type:`explain`,id:`for-loop`,title:`Repeating for each name in a list`,body:'`for f in list; do command; done` puts each value of the list into f one at a time and repeats the commands between `do` and `done`. If you write `*.md` as the list, each file name goes into f as one value, even if it has spaces. Splitting happens when you use the value, so wrap it inside the loop too, as in `"$f"`. Writing it on several lines or on one line joined with `;` means the same thing.',code:`# ~/memo/  ← current directory
# ├── buy.md
# └── my list.md
for f in *.md; do
  echo "[$f]"
done`,trace:["`for f in *.md; do` → `*.md` becomes buy.md and my list.md, and the first value, buy.md, goes into f",'`echo "[$f]"` → **[buy.md]**, and on the second turn **[my list.md]**',"`done` → the end of the loop. If values remain, it goes back to `do`"],output:`[buy.md]
[my list.md]
`,mistake:"Thinking `for f in *.md` already splits names at the spaces. A name expanded by `*` is one value even if it has spaces. Splitting happens when you write `$f` without quotes.",in_code:'A one-line loop from an AI, like `for f in *.md; do echo "$f"; done`, means the same thing. It just has `;` where the line breaks were.'},{type:`example`,id:`theory-sh-words-ex6`,kind:`choice`,title:`Club file list`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/class/  ← current directory
# ├── art club.csv
# └── math.csv
for n in *.csv; do
  printf '[%s]\\n' $n
done`,output:`[art]
[club.csv]
[math.csv]
`,choices:[`[art club.csv math.csv]`,`[*.csv]`,`[art club.csv]
[math.csv]`,`[art]
[club.csv]
[math.csv]`],answer:`[art]
[club.csv]
[math.csv]`,feedback:{"[art club.csv math.csv]":`Did you think for puts the whole list into n at once?`,"[*.csv]":`Did you think *.csv in the for list is not expanded and goes in as literal text?`,"[art club.csv]\n[math.csv]":`Did you think an unquoted $n inside the loop is also passed as one name?`},explanation:`*.csv expands into two values, art club.csv and math.csv, so the loop runs twice. But on the first turn the unquoted $n is split again at the space into two lines, [art] and [club.csv]; the second turn prints [math.csv].`,card:`for-loop`},{type:`summary`,points:[`The shell splits a line at spaces: the first word is the command and the rest are passed as arguments; runs of spaces vanish as if they were one.`,'A quoted part is one word even with spaces, and the quotes are removed before it is passed. Protect names with spaces with `"…"` or `\\ `.',"`*` is replaced before the command runs with the matching names in the current directory (in name order), and stays as is inside quotes.","`{a,b}` builds words in the order written, whether or not the files exist.",'An unquoted `$name` has its value split again at spaces, so wrap variables as `"$name"`. Names expanded in a `for` list go in one value at a time.',"`*` matches an empty spot too, so `memo*.md` also picks memo.md, and braces expand only with no spaces between the commas.","An unquoted `$name` also splits at newlines, and a `*` in its value expands again into file names."]}],covers:{"sh-words-01":[`words`],"sh-words-02":[`glob`],"sh-words-03":[`space-names`,`words`],"sh-words-04":[`glob`,`space-names`],"sh-words-05":[`brace`],"sh-words-06":[`for-loop`,`var-split`],"sh-words-07":[`brace`,`glob`,`words`],"sh-words-08":[`var-split`,`space-names`,`words`],"sh-words-09":[`words`,`space-names`,`glob`,`for-loop`],"sh-words-10":[`for-loop`,`glob`,`space-names`,`words`],"sh-words-11":[`var-split`,`brace`,`glob`],"sh-words-12":[`var-glob`,`glob`,`for-loop`],"sh-words-13":[`var-glob`,`words`],"sh-words-14":[`var-glob`,`var-split`,`glob`],"sh-words-15":[`glob`,`for-loop`]}},{id:`theory-sh-files`,version:2,concept_id:`sh-files`,title:`Working with files and folders`,minutes:17,level:`입문`,steps:[{type:`explain`,id:`mkdir-cp`,title:`Make a folder and put a copy in it`,body:"`mkdir name` makes an empty folder in the current directory (make directory). `cp source target` makes a copy of the source (copy) and leaves the source alone. If the target is an existing folder, a copy with the same name goes inside it; if the name does not exist, a new file with that name is created. `ls` shows only names; it does not add paths.",code:`# ~/diary/  ← current directory
# └── mon.txt
cp mon.txt tue.txt
mkdir old
cp mon.txt old/
ls
ls old`,trace:["`cp mon.txt tue.txt` → no file is named tue.txt, so a new copy with that name is created","`mkdir old` → makes an empty folder, old","`cp mon.txt old/` → old is an existing folder, so a copy of mon.txt goes inside it. The trailing `/` means 'into the folder'","`ls` → the original is still there → **mon.txt  old  tue.txt**","`ls old` → **mon.txt**"],output:`mon.txt  old  tue.txt
mon.txt
`,mistake:"Thinking `cp` moves the original. It only makes a copy, so the original stays too. The command that moves the original is `mv`.",in_code:"You often see an AI tell you to make a copy first, as in `cp settings.json settings.json.bak`, before editing a settings file. If something goes wrong, you can restore from the copy."},{type:`example`,id:`theory-sh-files-ex1`,kind:`choice`,title:`Copying a soup recipe`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/cook/  ← current directory
# ├── menu/
# └── soup.txt
cp soup.txt menu
cp soup.txt rice.txt
ls
ls menu`,output:`menu  rice.txt  soup.txt
soup.txt
`,choices:[`menu  rice.txt
soup.txt`,`menu  rice.txt  soup.txt
soup.txt`,`menu  rice.txt  soup.txt
rice.txt  soup.txt`,`menu  rice.txt  soup.txt
menu/soup.txt`],answer:`menu  rice.txt  soup.txt
soup.txt`,feedback:{"menu  rice.txt\nsoup.txt":`Did you think cp moves the original, so soup.txt disappears from the current directory?`,"menu  rice.txt  soup.txt\nrice.txt  soup.txt":`Did you think the second cp also makes its copy inside the menu folder used before?`,"menu  rice.txt  soup.txt\nmenu/soup.txt":`Did you think ls adds the folder path to the names inside a folder?`},explanation:`menu is an existing folder, so the first cp puts a copy of soup.txt inside it, and rice.txt is a new name, so a new copy is created in the current directory. The original stays, so the current directory has three names and menu holds soup.txt.`,card:`mkdir-cp`},{type:`explain`,id:`mv`,title:`mv moves or renames`,body:"`mv source target` moves the source (move) and leaves nothing behind. If the target is an existing folder, it moves inside it; if the name does not exist, it renames to that name. Folders follow the same rule: give an existing folder as the target and the two folders are not merged; the whole folder goes inside it. Give several, as in `mv a.txt b.txt docs/`, and they all move into the last folder.",code:`# ~/pics/  ← current directory
# ├── album/
# └── raw/
#     └── img1.png
mv raw/img1.png sea.png
mv raw album
ls
ls album`,trace:["`mv raw/img1.png sea.png` → sea.png does not exist, so img1.png in raw comes to the current directory and is renamed sea.png","`mv raw album` → album is an existing folder, so the whole raw folder goes inside album","`ls` → raw was moved away → **album  sea.png**","`ls album` → **raw**"],output:`album  sea.png
raw
`,mistake:"Thinking `mv raw album` merges the two folders' contents. If album already exists, raw goes inside it and becomes album/raw. To move only the files inside, write `mv raw/* album/`.",in_code:"From an AI, `mv old_name.py new_name.py` renames and `mv report.pdf docs/` moves into a folder. Check with `ls` first whether the last name is an existing folder, and you will not mix them up."},{type:`example`,id:`theory-sh-files-ex2`,kind:`choice`,title:`Filing finished work`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/work/  ← current directory
# ├── done/
# └── task.txt
mv task.txt done
mv done finished
ls
ls finished`,output:`finished
task.txt
`,choices:[`finished
task.txt`,`finished
done`,`finished  task.txt
task.txt`,`done  finished
task.txt`],answer:`finished
task.txt`,feedback:{"finished\ndone":`Did you think mv to the new name finished puts done inside a new folder with that name?`,"finished  task.txt\ntask.txt":`Did you think mv leaves the original and moves a copy?`,"done  finished\ntask.txt":`Did you think the original folder stays when you mv it to a new name?`},explanation:`done is an existing folder, so task.txt moves inside it. finished is a new name, so the done folder is renamed finished, and task.txt inside comes along.`,card:`mv`},{type:`explain`,id:`mv-into`,title:`Move into a folder under a new name`,body:"Write a name that does not exist yet at the end of the target path, as in `mv source folder/newname`, and it moves into that folder and renames in one step. The last part of the path is the new name, and the part before it must be an existing folder. If the folder does not exist, mv does not create it; it gives an error and the source stays put (the error wording differs slightly between macOS and Linux). `cp source folder/newname` follows the same rule and makes a copy with the new name inside that folder.",code:`# ~/desk/  ← current directory
# ├── box/
# └── todo.txt
cp todo.txt box/copy.txt
mv todo.txt box/mon.txt
ls
ls box`,trace:["`cp todo.txt box/copy.txt` → makes a copy named copy.txt inside box. The original stays","`mv todo.txt box/mon.txt` → moves it into box and renames it mon.txt","`ls` → todo.txt was moved → **box**","`ls box` → **copy.txt  mon.txt**"],output:`box
copy.txt  mon.txt
`,mistake:"Thinking `mv todo.txt box/mon.txt` makes a folder named mon.txt inside box and puts todo.txt in it. The mon.txt at the end of the path is the new name, so box gets one file, mon.txt.",in_code:"`mv report.pdf archive/report_old.pdf` from an AI is a common way to move a file into an archive folder while marking its name. If the archive folder does not exist yet, run `mkdir archive` first."},{type:`example`,id:`theory-sh-files-ex7`,kind:`choice`,title:`Moving the sold eggs record`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/farm/  ← current directory
# ├── sold/
# └── eggs.txt
mv eggs.txt sold/day1.txt
ls
ls sold`,output:`sold
day1.txt
`,choices:[`sold
eggs.txt`,`sold
day1.txt`,`day1.txt  sold`,`eggs.txt  sold
day1.txt`],answer:`sold
day1.txt`,feedback:{"sold\neggs.txt":`Did you think moving into a folder keeps the original name and ignores the new name after it?`,"day1.txt  sold":`Did you think it ignores the folder in the path and just renames it in the current directory?`,"eggs.txt  sold\nday1.txt":`Did you think mv, like cp, keeps the original?`},explanation:`sold is an existing folder and day1.txt is a name not yet inside it, so eggs.txt moves into sold and is renamed day1.txt. Only sold remains in the current directory, and sold holds day1.txt.`,card:`mv-into`},{type:`explain`,id:`overwrite`,title:`Same name? It overwrites without asking`,body:"If a file with the same name already exists at the target, `cp` and `mv` overwrite it without asking, and the old contents cannot be recovered. So before changing a file, keep a copy of the old one first. If you add `/` to the target, as in `cp file keep/`, and that folder does not exist yet, the copy fails, so create the folder for the copy first.",code:`# ~/game/  ← current directory
# ├── easy.cfg
# └── hard.cfg
# easy.cfg contents:
#   level=2
# hard.cfg contents:
#   level=9
mv easy.cfg hard.cfg
ls
cat hard.cfg`,trace:["`mv easy.cfg hard.cfg` → hard.cfg already exists, but it is overwritten by easy.cfg without asking","`ls` → only **hard.cfg** remains","`cat hard.cfg` → the old contents level=9 are gone → **level=2**"],output:`hard.cfg
level=2
`,mistake:"Thinking the terminal will ask or give an error if the same name exists. `cp` and `mv` overwrite silently.",in_code:"When an AI says 'replace it with this file' and gives `mv new.json config.json`, the old config.json is gone the moment it runs. Keep a copy first with `cp config.json config.json.bak` so you can go back."},{type:`example`,id:`theory-sh-files-ex3`,kind:`choice`,title:`Copying a score file`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/team/  ← current directory
# ├── a/
# │   └── score.txt
# └── score.txt
# a/score.txt contents:
#   9:1
# score.txt contents:
#   3:2
cp score.txt a/
cat a/score.txt`,output:`3:2
`,choices:[`9:1
3:2`,`3:2
9:1`,`9:1`,`3:2`],answer:`3:2`,feedback:{"9:1\n3:2":`Did you think cp adds the new contents to the end of a file with the same name?`,"3:2\n9:1":`Did you think cp puts the new contents first and keeps the old contents after them?`,"9:1":`Did you think cp skips copying when the same name already exists?`},explanation:`Even though a has a score.txt with the same name, cp overwrites it without asking. So a/score.txt holds only the newly copied 3:2.`,card:`overwrite`},{type:`explain`,id:`cp-r`,title:`Copying a folder needs -r`,body:"Plain `cp` copies only files; give it a folder and it prints an error and skips it (the wording differs slightly between macOS and Linux). In `cp -r folder target`, `-r` is an option that copies the folder with everything inside it. If the target name does not exist, a new folder with that name is created; if it is an existing folder, the whole folder goes inside it. When you copy many files at once, as with `src/*`, the target must be an existing folder, so create it first, as in `mkdir keep && cp src/* keep/` (`&&` runs the next command if the previous one succeeds).",code:`# ~/site/  ← current directory
# ├── css/
# │   ├── base.css
# │   └── dark.css
# └── old/
cp -r css new
cp -r css old
ls new
ls old`,trace:["`cp -r css new` → new does not exist, so a new folder new is created as a full copy of css","`cp -r css old` → old is an existing folder, so the whole css folder goes inside it","`ls new` → the contents of css as they were → **base.css  dark.css**","`ls old` → **css**"],output:`base.css  dark.css
css
`,mistake:"Copying a folder without `-r`, as in `cp css new`. The folder is not copied and you only get an error message.",in_code:"`cp -r project project_backup` from an AI is a common way to back up a whole project folder. Be careful: run it twice and the second time project goes inside project_backup."},{type:`example`,id:`theory-sh-files-ex4`,kind:`choice`,title:`Backing up the posts folder`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/blog/  ← current directory
# └── posts/
#     ├── a.md
#     └── b.md
mkdir drafts
cp -r posts drafts
ls drafts`,output:`posts
`,choices:[`posts`,`a.md  b.md  posts`,`a.md  b.md`],answer:`posts`,feedback:{"a.md  b.md  posts":`Did you think cp -r copies both the whole folder and the files inside it?`,"a.md  b.md":`Did you think cp -r puts only the files inside when the target is an existing folder?`},explanation:`mkdir made drafts first, so the target of cp -r is an existing folder. So the whole posts folder goes inside drafts, and ls drafts shows posts.`,card:`cp-r`},{type:`explain`,id:`rm`,title:`Deleting: rm, rm -r, rmdir`,body:"`rm file` deletes a file without going through the trash, so you cannot undo it. For a folder, `rm -r folder` deletes it with everything inside (-r means all the way in). `rmdir folder` deletes only empty folders; if anything is inside, it gives an error and leaves it. So using `rmdir` when you clean up after emptying a folder keeps you from deleting files you left by mistake.",code:`# ~/box/  ← current directory
# ├── cache/
# │   └── x.tmp
# ├── empty/
# ├── hello.txt
# └── note.txt
rm note.txt
rmdir empty
rm -r cache
ls`,trace:["`rm note.txt` → deletes note.txt right away. It does not go to the trash","`rmdir empty` → it is an empty folder, so it is deleted","`rm -r cache` → deletes the folder along with x.tmp inside","`ls` → only **hello.txt** remains"],output:`hello.txt
`,mistake:"Trying to delete a folder with files in it using `rmdir`. If it is not empty, you get a 'Directory not empty' error and it stays. Move or delete the files inside first.",in_code:"In `rm -rf node_modules` from an AI, `-f` means delete without asking and without an error if it does not exist. Always check with `pwd` that you are in the right place before running it."},{type:`example`,id:`theory-sh-files-ex5`,kind:`choice`,title:`Tidying the desk`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/desk/  ← current directory
# ├── a/
# │   └── x.txt
# ├── b/
# └── c.txt
mv a/x.txt .
rmdir a
rm -r b
ls`,output:`c.txt  x.txt
`,choices:[`a  c.txt  x.txt`,`b  c.txt  x.txt`,`a  b  c.txt  x.txt`,`c.txt  x.txt`],answer:`c.txt  x.txt`,feedback:{"a  c.txt  x.txt":`Did you think rmdir still cannot delete folder a after the file is taken out?`,"b  c.txt  x.txt":`Did you think rm cannot delete a folder even with -r?`,"a  b  c.txt  x.txt":`Did you think rmdir and rm -r only empty the folders and keep the folders themselves?`},explanation:`mv a/x.txt . takes x.txt out into the current folder (.), emptying a. So rmdir a succeeds, and rm -r b deletes the whole folder, leaving only c.txt and x.txt.`,card:`rm`},{type:`explain`,id:`keep-going`,title:`The next line runs even after an error`,body:"The terminal does not stop when one line fails; it runs the next line. If `cd` fails because of a typo, the location stays the same, so the next command runs in the folder you were already in. If a delete command like `rm -r *` comes next, every name in that original folder becomes a target. Before deleting, check your location with `pwd`, or chain them as in `cd folder && rm …` so the delete runs only if the move succeeded.",code:`# ~/web/  ← current directory
# ├── dist/
# │   └── a.js
# └── index.html
cd dsit
pwd
echo *`,trace:["`cd dsit` → a typo for dist, so it fails → **bash: cd: dsit: No such file or directory**","`pwd` → the next line runs despite the error, and the location is unchanged → **/home/mina/web**","`echo *` → `*` expands into the names inside web → **dist index.html**. Had `rm -r *` been here, both would have been deleted"],output:`bash: cd: dsit: No such file or directory
/home/mina/web
dist index.html
`,mistake:`Thinking the following lines will not run because the previous line had an error. Each line runs separately, so commands after a failed line still run from the original location.`,in_code:"When a cleanup command from an AI has `&&`, as in `cd build && rm -r *`, it is a safety catch meaning 'delete only if the move succeeded'. Type it as two separate lines and that safety catch is gone."},{type:`example`,id:`theory-sh-files-ex6`,kind:`choice`,title:`Making a pictures folder in the book folder`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/book/  ← current directory
# ├── ch1/
# └── cover.png
cd ch2
mkdir img
ls`,output:`bash: cd: ch2: No such file or directory
ch1  cover.png  img
`,choices:[`ch1  cover.png  img`,`bash: cd: ch2: No such file or directory`,`bash: cd: ch2: No such file or directory
ch1  cover.png  img`,`img`],answer:`bash: cd: ch2: No such file or directory
ch1  cover.png  img`,feedback:{"ch1  cover.png  img":`Did you think a failed cd moves on without any message?`,"bash: cd: ch2: No such file or directory":`Did you think the lines after a failed line do not run?`,img:`Did you think cd creates a missing folder and moves into it?`},explanation:`ch2 does not exist, so cd gives an error and the location stays book. The next line still runs, so img is created inside book, and ls shows ch1, cover.png and img.`,card:`keep-going`},{type:`summary`,points:["`mkdir` makes a folder, `cp` makes a copy and keeps the original, and `mv` moves or renames the original.",`If the target is an existing folder, it goes inside; if the name does not exist, it takes that name. Folders work the same way and are never merged.`,"`cp` and `mv` overwrite a file with the same name without asking. Keep a copy before changing things.","Copy folders with `cp -r`, and the target for many files at once must be an existing folder.","`rm` cannot be undone; `rm -r` deletes a whole folder and `rmdir` deletes only empty folders.","Even when one line fails, the next line runs from the original location, so check your location before deleting or chain with `&&`.","`mv source folder/newname` moves into that folder and renames at the same time (`cp` works the same), and the folder must already exist."]}],covers:{"sh-files-01":[`mkdir-cp`],"sh-files-02":[`mv`],"sh-files-03":[`overwrite`,`mkdir-cp`,`rm`],"sh-files-04":[`keep-going`,`rm`],"sh-files-05":[`cp-r`,`mv`],"sh-files-06":[`mv`,`rm`,`cp-r`],"sh-files-07":[`mkdir-cp`,`cp-r`,`overwrite`],"sh-files-08":[`mv`,`mkdir-cp`,`rm`,`cp-r`],"sh-files-09":[`mv`,`overwrite`],"sh-files-10":[`rm`,`keep-going`],"sh-files-11":[`mv`,`overwrite`],"sh-files-12":[`mkdir-cp`,`overwrite`,`mv`,`cp-r`],"sh-files-13":[`mv-into`,`keep-going`],"sh-files-14":[`cp-r`,`mkdir-cp`],"sh-files-15":[`rm`,`overwrite`,`mv`]}},{id:`theory-sh-redirect`,version:4,concept_id:`sh-redirect`,title:`Saving output and pipes`,minutes:17,level:`중급`,steps:[{type:`explain`,id:`write`,title:`> writes fresh, >> appends`,body:"A command normally prints its result to the screen, but add `> file` after it and it writes to that file instead (redirection: changing where output goes). `>` creates the file if it does not exist, and if it does, empties it first and then writes. `>>` does not empty it; it appends to the end of the file. What you send to a file does not appear on the screen, so check it with `cat`.",code:`# ~/  ← current directory
echo "day 1" >> study.txt
echo "day 2" >> study.txt
cat study.txt
echo "new entry" > study.txt
cat study.txt`,trace:['`echo "day 1" >> study.txt` → study.txt does not exist, so it is created and day 1 is written. Nothing appears on the screen','`echo "day 2" >> study.txt` → appends to the end without emptying',"`cat study.txt` → two lines, **day 1** and **day 2**",'`echo "new entry" > study.txt` → it is `>`, so the file is emptied first and then written',"`cat study.txt` → **new entry**"],output:`day 1
day 2
new entry
`,mistake:"Thinking `>` also appends. `>` empties the whole file before writing, so everything recorded until then is lost.",in_code:'When an AI gives a command that adds a line to a settings file, like `echo "DEBUG=1" >> .env`, make sure it is `>>`. Use `>` by mistake and all the existing settings are erased.'},{type:`example`,id:`theory-sh-redirect-ex1`,kind:`choice`,title:`Screen and file`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
echo "one" > n.txt
echo "two" >> n.txt
echo "three"
cat n.txt`,output:`three
one
two
`,choices:[`one
two
three`,`one
two
three
one
two`,`three
one
two`,`three
two`],answer:`three
one
two`,feedback:{"one\ntwo\nthree":`Did you think echo "three" also goes into n.txt, like the lines before it?`,"one\ntwo\nthree\none\ntwo":`Did you think what you send to a file with > or >> also appears on the screen?`,"three\ntwo":`Did you think >> also empties the file and writes it fresh?`},explanation:`The first two lines write to n.txt instead of the screen, and only echo "three", which has no >, appears on the screen. Then cat shows one and two, which were stored in the file.`,card:`write`},{type:`explain`,id:`pipe`,title:`Filtering through a pipe`,body:"`grep word file` prints only the lines of the file that contain that word. `|` (a pipe) passes the left command's output to the right command as input, instead of to the screen. `head -n 2` keeps only the first 2 of the lines it receives, and `tail -n 2` only the last 2. So `grep … | tail -n 1` means 'the last of the filtered lines'.",code:`# ~/  ← current directory
# └── pay.log
# pay.log contents:
#   OK 1200
#   FAIL card declined
#   OK 800
#   FAIL low balance
grep OK pay.log
grep FAIL pay.log | tail -n 1`,trace:["`grep OK pay.log` → only the lines containing OK → **OK 1200**, **OK 800**","`grep FAIL pay.log | tail -n 1` → the two FAIL lines go to tail, which keeps only the last one → **FAIL low balance**"],output:`OK 1200
OK 800
FAIL low balance
`,mistake:"Thinking `tail -n 1` after a pipe shows the last line of the file. A command after a pipe receives only the lines the previous command passed, not the file.",in_code:"`grep error server.log | tail -n 20`, which an AI gives you for checking logs, means 'the last 20 of the lines containing error'. It is a combination for seeing the most recent errors."},{type:`example`,id:`theory-sh-redirect-ex2`,kind:`choice`,title:`Tasks left to do`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── tasks.txt
# tasks.txt contents:
#   done laundry
#   todo cleaning
#   todo shopping
#   done workout
grep todo tasks.txt | tail -n 1`,output:`todo shopping
`,choices:[`todo cleaning
todo shopping`,`done workout`,`todo shopping`,`todo cleaning`],answer:`todo shopping`,feedback:{"todo cleaning\ntodo shopping":`Did you think tail -n 1 after a pipe does not reduce the number of lines it receives?`,"done workout":`Did you think tail looks at the last line of the whole file rather than grep's result?`,"todo cleaning":`Did you think tail -n 1 keeps the first of the lines it receives?`},explanation:`grep picks only the two lines containing todo and passes them on, and tail -n 1 keeps the last of those two. So todo shopping appears.`,card:`pipe`},{type:`explain`,id:`stderr`,title:`Results and errors use different channels`,body:"A command sends its normal results to standard output and its error messages to a different channel called standard error. Both show on the screen, but `>` sends only standard output to the file, so errors stay on the screen. `>` is the same as `1>`, and `2>` sends only standard error to a file. `/dev/null` in `2> /dev/null` is a special place that discards whatever it receives, so it hides the errors.",code:`# ~/  ← current directory
# └── fruit.txt
# fruit.txt contents:
#   apple
cat fruit.txt no.txt > ok.txt
cat ok.txt
cat no.txt 2> /dev/null`,trace:["`cat fruit.txt no.txt > ok.txt` → apple goes to ok.txt, and only the error that no.txt does not exist reaches the screen → **cat: no.txt: No such file or directory**","`cat ok.txt` → the file holds only the normal result → **apple**","`cat no.txt 2> /dev/null` → the error is discarded, so nothing appears on the screen"],output:`cat: no.txt: No such file or directory
apple
`,mistake:"Thinking it was not saved because text stayed on the screen after `> file`. What stays on the screen is usually standard error, which `>` does not redirect.",in_code:"A `2>/dev/null` at the end of an AI's command discards error messages. When you are trying to find out why a command fails, remove that part and run it again so you can see the error."},{type:`example`,id:`theory-sh-redirect-ex3`,kind:`choice`,title:`Two song files`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── song.txt
# song.txt contents:
#   la la la
cat song.txt nosong.txt 2> e.txt
cat e.txt`,output:`la la la
cat: nosong.txt: No such file or directory
`,choices:[`la la la
cat: nosong.txt: No such file or directory`,`cat: nosong.txt: No such file or directory
la la la`,`la la la`],answer:`la la la
cat: nosong.txt: No such file or directory`,feedback:{"cat: nosong.txt: No such file or directory\nla la la":`Did you think 2> sends the normal result to the file and leaves the error on the screen?`,"la la la":`Did you think an error sent with 2> is discarded and not kept in the file either?`},explanation:`2> sends only standard error to e.txt, so the first line shows only la la la on the screen. Then cat e.txt shows the error message stored in the file.`,card:`stderr`},{type:`explain`,id:`merge`,title:`2>&1 sends errors where output goes`,body:"`2>&1` means 'send standard error to wherever standard output is going right now'. Redirections apply from left to right, so `> both.txt 2>&1` first moves output to the file and then sends errors to that file too. The other way round, `2>&1 > one.txt` first sends errors to where output was at that moment, the screen, and then moves only output to the file, so errors stay on the screen. Redirect the same channel twice, as in `> a.txt >> b.txt`, and it goes only to the last place.",code:`# ~/  ← current directory
# └── fruit.txt
# fruit.txt contents:
#   apple
cat fruit.txt no.txt > both.txt 2>&1
cat both.txt
cat fruit.txt no.txt 2>&1 > one.txt`,trace:["`cat fruit.txt no.txt > both.txt 2>&1` → output moves to both.txt, then errors go there too, so nothing appears on the screen","`cat both.txt` → it holds both → **apple**, **cat: no.txt: No such file or directory**","`cat fruit.txt no.txt 2>&1 > one.txt` → errors first go to where output was then, the screen, and only output goes to one.txt → **cat: no.txt: No such file or directory**"],output:`apple
cat: no.txt: No such file or directory
cat: no.txt: No such file or directory
`,mistake:"Thinking `2>&1` works the same wherever you put it. Redirections apply from the left, so it must come after `> file` for errors to go into that file too.",in_code:"`python3 train.py > run.log 2>&1` from an AI is a common way to keep both results and errors in run.log. Copy it exactly, including where `2>&1` sits."},{type:`example`,id:`theory-sh-redirect-ex4`,kind:`choice`,title:`The order where the error comes first`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── song.txt
# song.txt contents:
#   la la la
cat x.txt > saved.txt 2>&1
cat song.txt >> saved.txt
echo "on screen"
cat saved.txt`,output:`on screen
cat: x.txt: No such file or directory
la la la
`,choices:[`cat: x.txt: No such file or directory
on screen
la la la`,`on screen
la la la`,`on screen
cat: x.txt: No such file or directory
la la la`,`on screen
la la la
cat: x.txt: No such file or directory`],answer:`on screen
cat: x.txt: No such file or directory
la la la`,feedback:{"cat: x.txt: No such file or directory\non screen\nla la la":`Did you think 2>&1 placed after > saved.txt still sends the error to the screen?`,"on screen\nla la la":`Did you think 2>&1 discards the error?`,"on screen\nla la la\ncat: x.txt: No such file or directory":`Did you think normal results always go into a file before errors?`},explanation:`The 2>&1 comes after > saved.txt, so the first command's error goes to saved.txt, and the second command appends la la la after it with >>. So only on screen appears on the screen, and in the file the error, written first, comes before la la la.`,card:`merge`},{type:`explain`,id:`same-file`,title:`Writing straight back to the file you read empties it`,body:"`sort file` prints the lines sorted in character order. But if you write back to the file you are reading with `>`, as in `sort menu.txt > menu.txt`, the shell handles `>` before running the command and empties menu.txt first. Then sort reads an empty file, so the result is empty too. `sort -o menu.txt menu.txt` is safe because sort reads everything before saving, and you can also write to another file and swap it in with `mv`.",code:`# ~/  ← current directory
# └── menu.txt
# menu.txt contents:
#   soup
#   bread
sort -o menu.txt menu.txt
cat menu.txt
sort menu.txt > menu.txt
cat menu.txt`,trace:["`sort -o menu.txt menu.txt` → reads everything, sorts it, then saves to the same file","`cat menu.txt` → in alphabetical order → **bread**, **soup**","`sort menu.txt > menu.txt` → the shell handles `>` before running, emptying the file, and sort reads an empty file","`cat menu.txt` → nothing appears. The contents are gone"],output:`bread
soup
`,mistake:"Thinking `sort f > f` sorts and saves in place. `>` empties the file first, so whatever you do, the result is empty. The same goes for any command, such as `grep` or `head`.",in_code:"When an AI edits and saves the same file, it often writes the result to a different file first, as in `> new.txt`, checks it, and then swaps it in with `mv new.txt originalname`."},{type:`example`,id:`theory-sh-redirect-ex5`,kind:`choice`,title:`Keeping only the top of the ranking`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── top.txt
# top.txt contents:
#   1st Min
#   2nd Jun
#   3rd Seo
head -n 2 top.txt > top.txt
cat top.txt
echo "end"`,output:`end
`,choices:[`1st Min
2nd Jun
3rd Seo
end`,`1st Min
2nd Jun
end`,`end`],answer:`end`,feedback:{"1st Min\n2nd Jun\n3rd Seo\nend":`Did you think > writes nothing to a file that is being read?`,"1st Min\n2nd Jun\nend":`Did you think the file is rewritten after head has read the first two lines?`},explanation:`The shell handles > top.txt before running head, emptying the file. head reads an empty file and writes nothing, so cat shows nothing and only end appears.`,card:`same-file`},{type:`explain`,id:`tee`,title:`tee writes to the screen and a file`,body:"`tee file` shows what it receives through a pipe on the screen as is, and writes the same content to a file. Use it when you want to watch the result and keep a record too. Plain `tee` empties the file and writes, like `>`; add `-a` (append) and it appends to the end, like `>>`.",code:`# ~/  ← current directory
# └── pay.log
# pay.log contents:
#   OK 1200
#   FAIL card declined
#   OK 800
grep OK pay.log | tee ok.txt
cat ok.txt`,trace:["`grep OK pay.log | tee ok.txt` → shows the two filtered lines on the screen and writes them to ok.txt → **OK 1200**, **OK 800**","`cat ok.txt` → the file has the same two lines → **OK 1200**, **OK 800**"],output:`OK 1200
OK 800
OK 1200
OK 800
`,mistake:"Leaving out `-a` when using `tee` several times. Each time it empties the file and writes, so only the last result remains.",in_code:"`bash install.sh | tee install.log`, which an AI gives when it says 'keep an install log', lets you watch the progress on the screen while saving the same content to a file. A pipe passes only standard output, so to keep error messages too, write `bash install.sh 2>&1 | tee install.log`."},{type:`example`,id:`theory-sh-redirect-ex6`,kind:`choice`,title:`Check log`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
echo "check start" | tee -a check.txt
echo "check end" | tee check.txt
cat check.txt`,output:`check start
check end
check end
`,choices:[`check start
check end
check end`,`check end`,`check start
check end
check start
check end`],answer:`check start
check end
check end`,feedback:{"check end":`Did you think what goes to tee does not appear on the screen and only goes into the file?`,"check start\ncheck end\ncheck start\ncheck end":`Did you think tee without -a also appends to the end of the file?`},explanation:`tee shows the lines it receives on the screen, so check start and check end appear in turn. The second tee has no -a, so it empties check.txt and writes, leaving only check end for cat.`,card:`tee`},{type:`explain`,id:`pipe-stderr`,title:`A redirection belongs to its command and runs first`,body:"A redirection like `>` or `2>&1` attaches to the one command it follows, and the shell handles it before running that command. So `ls > list.txt` creates list.txt first and then runs ls, so the list includes list.txt itself (ls writes one name per line when sent to a file or pipe). In the piped `cat a.txt | tee log.txt 2>&1`, the `2>&1` also attaches only to tee at the end, so cat's error does not go into the pipe and appears directly on the screen. To pass cat's error through the pipe too, put it right after cat, as in `cat a.txt 2>&1 | tee log.txt`.",code:`# ~/  ← current directory
# └── a.txt
ls > list.txt
cat list.txt
cat no.txt | tee log.txt 2>&1
cat log.txt
cat no.txt 2>&1 | tee log.txt
cat log.txt`,trace:["`ls > list.txt` → the shell creates list.txt first and then runs ls. Nothing appears on the screen","`cat list.txt` → one name per line, including list.txt itself → **a.txt**, **list.txt**","`cat no.txt | tee log.txt 2>&1` → `2>&1` is attached to tee, so cat's error goes straight to the screen → **cat: no.txt: No such file or directory**","`cat log.txt` → tee received nothing, so log.txt is empty. Nothing appears","`cat no.txt 2>&1 | tee log.txt` → cat's error goes through the pipe and tee shows it on the screen → **cat: no.txt: No such file or directory**","`cat log.txt` → this time it is in the file too → **cat: no.txt: No such file or directory**"],output:`a.txt
list.txt
cat: no.txt: No such file or directory
cat: no.txt: No such file or directory
cat: no.txt: No such file or directory
`,mistake:"Thinking a `2>&1` at the end of a line collects errors from the whole line. A `2>&1` on the command after a pipe moves only that command's errors, so pass the first command's errors by writing it right after that command, as in `A 2>&1 | B`.",in_code:"In `python3 train.py 2>&1 | tee train.log` from an AI, `2>&1` sits before the pipe so errors are logged too. Rewrite it as `python3 train.py | tee train.log 2>&1` and errors appear only on the screen and are missing from the log."},{type:`example`,id:`theory-sh-redirect-ex7`,kind:`choice`,title:`Sorted orders`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── a.txt
# a.txt contents:
#   order 1
cat a.txt b.txt | sort > s.txt 2>&1
echo "file:"
cat s.txt`,output:`cat: b.txt: No such file or directory
file:
order 1
`,choices:[`cat: b.txt: No such file or directory
file:
order 1`,`file:
order 1
cat: b.txt: No such file or directory`,`file:
order 1`,`cat: b.txt: No such file or directory
file:`],answer:`cat: b.txt: No such file or directory
file:
order 1`,feedback:{"file:\norder 1\ncat: b.txt: No such file or directory":`Did you think the 2>&1 at the end of the line also sends cat's error through the pipe into s.txt?`,"file:\norder 1":`Did you think the first command's error does not appear on the screen in a piped line?`,"cat: b.txt: No such file or directory\nfile:":`Did you think nothing goes through the pipe when the first command partly fails?`},explanation:`2>&1 attaches only to sort right before it, so cat's error does not go into the pipe and appears directly on the screen. order 1, which cat read, goes through the pipe and sort writes it to s.txt, so the file holds only order 1.`,card:`pipe-stderr`},{type:`summary`,points:["`> file` empties and writes, and `>> file` appends to the end. What you send to a file does not appear on the screen.","`|` passes the previous command's output to the next command as input. Filter with `grep` and trim the start or end with `head` and `tail`.","Normal results are standard output and errors are standard error. `>` moves only standard output, `2>` only standard error, and `/dev/null` is a place that discards.","Redirections apply from the left, so to put both in a file, write them in the order `> file 2>&1`.","Writing straight to the file you read with `>` empties it first, so use `sort -o` or another file plus `mv`.","`tee` writes to the screen and a file together, and appends only with `-a`.","A redirection applies to the one command it is attached to, before it runs. `A | B 2>&1` moves only B's errors, so to pass A's errors too, write `A 2>&1 | B`."]}],covers:{"sh-redirect-01":[`write`],"sh-redirect-02":[`pipe`],"sh-redirect-03":[`stderr`,`merge`],"sh-redirect-04":[`same-file`],"sh-redirect-05":[`tee`],"sh-redirect-06":[`merge`],"sh-redirect-07":[`merge`,`write`],"sh-redirect-08":[`same-file`,`write`],"sh-redirect-09":[`tee`,`pipe`,`write`],"sh-redirect-10":[`write`,`same-file`,`stderr`],"sh-redirect-11":[`tee`,`merge`,`stderr`],"sh-redirect-12":[`tee`,`stderr`,`write`,`pipe`],"sh-redirect-13":[`pipe-stderr`,`write`],"sh-redirect-14":[`pipe-stderr`,`merge`,`tee`,`write`]}},{id:`theory-sh-chain`,version:3,concept_id:`sh-chain`,title:`Exit codes and chaining commands`,minutes:15,level:`중급`,steps:[{type:`explain`,id:`exit-code`,title:`Every command leaves an exit code`,body:"When a command finishes, it leaves a number called an exit code. 0 means success, and any non-zero number, like 1, means failure. `$?` holds the exit code of the command just before, so you can see it with `echo $?`. Run another command and `$?` changes to that command's result.",code:`# ~/  ← current directory
# └── music/
cd music
echo $?
cd film
echo $?
echo $?`,trace:["`cd music` → the folder exists, so it succeeds. No output","`echo $?` → the previous command succeeded → **0**","`cd film` → there is no film inside music → **bash: cd: film: No such file or directory**","`echo $?` → it failed → **1**","`echo $?` → this time the `echo` just before succeeded → **0**"],output:`0
bash: cd: film: No such file or directory
1
0
`,mistake:`Thinking 1 means true (success), as in Python. In the shell, exit code 0 is success and anything non-zero is failure.`,in_code:"An `exit 1` at the end of an AI-written script means 'end as a failure'. The next command or another program looks at this number to decide whether it succeeded or failed."},{type:`example`,id:`theory-sh-chain-ex1`,kind:`choice`,title:`Two greeting files`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── hi.txt
# hi.txt contents:
#   hello
cat hi.txt
cat bye.txt
echo $?`,output:`hello
cat: bye.txt: No such file or directory
1
`,choices:[`hello
cat: bye.txt: No such file or directory
0`,`hello
cat: bye.txt: No such file or directory
1`,`hello
1`],answer:`hello
cat: bye.txt: No such file or directory
1`,feedback:{"hello\ncat: bye.txt: No such file or directory\n0":`Did you think $? is 0 because cat hi.txt succeeded earlier?`,"hello\n1":`Did you think a failed command's error message does not appear on the screen?`},explanation:`$? is the result of the command just before, cat bye.txt. bye.txt does not exist, so an error message appears and it fails, giving 1.`,card:`exit-code`},{type:`explain`,id:`and-semi`,title:`&& only on success, ; always`,body:"`A && B` runs B only if A succeeded (exit code 0). `A ; B` runs B after A whether it succeeded or failed, the same as writing them on separate lines. Either way, a failed command's error message still appears on the screen. `&&` only blocks commands chained on the same line; the next line runs on its own.",code:`# ~/  ← current directory
# └── menu.txt
# menu.txt contents:
#   noodles
cat menu.txt && echo "read ok"
cat memo.txt && echo "read ok"
cat memo.txt ; echo "next step"`,trace:['`cat menu.txt && echo "read ok"` → cat succeeds, so echo runs too → **noodles**, **read ok**','`cat memo.txt && echo "read ok"` → memo.txt does not exist, so it fails; echo is skipped and only the error appears → **cat: memo.txt: No such file or directory**','`cat memo.txt ; echo "next step"` → the part after `;` runs even after a failure → after the error, **next step**'],output:`noodles
read ok
cat: memo.txt: No such file or directory
cat: memo.txt: No such file or directory
next step
`,mistake:"Thinking `;` also needs the previous command to succeed before running the next. `;` only sets the order, so the next command runs even after a failure.",in_code:"`cd my-app && npm install` or `mkdir out && cd out` from an AI is meant to stop there if the earlier step fails. Remove `&&` and type them as two lines, and the next line runs even after a failure. The same goes for lines that build up one file with `>` (write fresh) or `>>` (append): only the failed line's content is missing, and the next lines keep running."},{type:`example`,id:`theory-sh-chain-ex2`,kind:`choice`,title:`A line going to a missing folder`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
cd nowhere && echo "arrived"
echo "next line"`,output:`bash: cd: nowhere: No such file or directory
next line
`,choices:[`bash: cd: nowhere: No such file or directory`,`next line`,`bash: cd: nowhere: No such file or directory
next line`,`bash: cd: nowhere: No such file or directory
arrived
next line`],answer:`bash: cd: nowhere: No such file or directory
next line`,feedback:{"bash: cd: nowhere: No such file or directory":`Did you think that once && blocks, the next line does not run either?`,"next line":`Did you think a failed command's error message is hidden in a line joined with &&?`,"bash: cd: nowhere: No such file or directory\narrived\nnext line":`Did you think && runs the next part whether the previous command succeeded or failed?`},explanation:`cd fails and its error message appears, and && skips only echo "arrived" on the same line. The next line runs on its own, so next line appears.`,card:`and-semi`},{type:`explain`,id:`or`,title:`|| only on failure`,body:"`A || B` runs B only if A failed, so use it to report a failure or do something else instead. `true` always succeeds and `false` always fails, which makes them handy for checking the rules. `A && B || C` is usually read as 'if A succeeds, B; if it fails, C', but `||` looks at the result of everything just before it, so even if A succeeds, C runs when B fails. Putting `&&` or `||` at the end of a line means the command continues on the next line.",code:`# ~/  ← current directory
# └── pen.txt
# pen.txt contents:
#   blue
cat ink.txt || echo "cannot read"
cat pen.txt > /dev/null || echo "cannot read"
true && echo "B" || echo "C"
true && false || echo "C"`,trace:['`cat ink.txt || echo "cannot read"` → cat fails, so the next part runs too → after the error, **cannot read**','`cat pen.txt > /dev/null || echo "cannot read"` → the contents are thrown into `/dev/null` (a place that discards what it gets), and it succeeded, so the next part is skipped and nothing appears','`true && echo "B" || echo "C"` → true succeeds → prints B and succeeds → C is skipped → **B**','`true && false || echo "C"` → false after the success fails, so → **C**'],output:`cat: ink.txt: No such file or directory
cannot read
B
C
`,mistake:"Reading `A && B || C` as 'look only at A, then run B or C'. If B fails, C runs too.",in_code:"`cd \"$dir\" || exit 1` in an AI-written script means 'if the move fails, end the script as a failure'. A long line is sometimes broken after `&&` or `||` and written as two lines."},{type:`example`,id:`theory-sh-chain-ex3`,kind:`choice`,title:`Twice into a folder with the same name`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── docs/
cd docs || echo "fail1"
cd docs || echo "fail2"
pwd`,output:`bash: cd: docs: No such file or directory
fail2
/home/mina/docs
`,choices:[`bash: cd: docs: No such file or directory
/home/mina/docs`,`bash: cd: docs: No such file or directory
fail2
/home/mina/docs`,`/home/mina/docs`,`fail1
bash: cd: docs: No such file or directory
fail2
/home/mina/docs`],answer:`bash: cd: docs: No such file or directory
fail2
/home/mina/docs`,feedback:{"bash: cd: docs: No such file or directory\n/home/mina/docs":`Did you think that once an error message appears, the command after || is skipped?`,"/home/mina/docs":`Did you think the second cd docs also looks for docs from home, like the first?`,"fail1\nbash: cd: docs: No such file or directory\nfail2\n/home/mina/docs":`Did you think || runs the next part even when the previous command succeeded?`},explanation:`The cd on the first line succeeds, so fail1 does not appear and the location changes to docs. The second line looks for docs inside docs and fails, so the error and fail2 appear, and the location stays docs.`,card:`or`},{type:`explain`,id:`guard`,title:`Don't delete if the move failed`,body:"If `cd folder` fails, the location stays the same, so commands joined after it with `;` or a line break run in the original location. If that was a delete command, `*` expands into names in the original location and the wrong files get deleted. `cd folder && rm *.log` is safe because rm is skipped if the move fails. Also, when `*` finds no matching names, it does not expand and is passed as the literal text `*.log`. With `echo` you see that text as is; when `cat` or `rm` receives it, you get an error saying no file has that name.",code:`# ~/web/  ← current directory
# └── old.log
cd logs && echo *.log
cd logs ; echo *.log
echo logs/*.log`,trace:["`cd logs && echo *.log` → the move fails, so echo is skipped and only the error appears → **bash: cd: logs: No such file or directory**","`cd logs ; echo *.log` → echo runs despite the failure and expands in the current directory (web) → after the error, **old.log**. Had it been rm instead of echo, old.log would have been deleted","`echo logs/*.log` → logs does not exist, so nothing matches and it stays as literal text → **logs/*.log**"],output:`bash: cd: logs: No such file or directory
bash: cd: logs: No such file or directory
old.log
logs/*.log
`,mistake:"Believing that the command after `cd` joined with `;` runs in the new folder. If `cd` fails, it runs in the original location.",in_code:"Leave the `&&` in a cleanup command from an AI, like `cd build && rm -rf *`, as it is. Before deleting, swap `rm` for `echo` and run it to preview what the targets are."},{type:`example`,id:`theory-sh-chain-ex4`,kind:`choice`,title:`Looking for photos that aren't there`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/cam/  ← current directory
# ├── a.jpg
# └── b.jpg
cat *.png 2>/dev/null && echo "done"
echo *.png *.jpg`,output:`*.png a.jpg b.jpg
`,choices:[`a.jpg b.jpg`,`done
a.jpg b.jpg`,`done
*.png a.jpg b.jpg`,`*.png a.jpg b.jpg`],answer:`*.png a.jpg b.jpg`,feedback:{"a.jpg b.jpg":`Did you think *.png disappears when no names match?`,"done\na.jpg b.jpg":`Did you think *.png disappears when nothing matches, so cat succeeds?`,"done\n*.png a.jpg b.jpg":`Did you think && runs echo even after cat fails?`},explanation:`No file ends in .png, so cat tries to open the literal text *.png and fails, and the error is discarded by 2>/dev/null so you do not see it. So && skips echo "done". In the next line's echo, *.png stays as literal text and *.jpg expands into two names.`,card:`guard`},{type:`explain`,id:`if-pipe`,title:`if looks at exit codes, pipes pass output`,body:"`if command; then …; fi` also looks at the command's exit code, like `&&`, and runs what is between `then` and `fi` only when it is 0 (success). `python3 file.py` runs a Python file; if the program ends with `sys.exit(2)`, that number becomes the exit code, and if it runs to the end without errors, the code is 0. By contrast, `A | B` is not a condition; it simply runs both commands together and passes A's output to B, so B runs even if A fails. A's output then goes to B instead of the screen.",code:`# ~/  ← current directory
# └── ping.py
# ping.py contents:
#   import sys
#   print("no response")
#   sys.exit(2)
python3 ping.py
echo $?
if python3 ping.py; then
  echo "ok"
fi`,trace:["`python3 ping.py` → prints no response and ends with `sys.exit(2)` → **no response**","`echo $?` → **2**. It is not 0, so it is a failure","`if python3 ping.py; then` → runs it again, so **no response** appears, and the exit code is not 0, so",'`echo "ok"` → is skipped',"`fi` → the end of the if"],output:`no response
2
no response
`,mistake:"Thinking `A | B`, like `&&`, runs B only if A succeeds. A pipe runs both commands together, so B runs even if A fails.",in_code:"`if pytest; then git push; fi` in an AI-written script means push only if all tests passed (0). Test tools end with a non-zero code if any test failed."},{type:`example`,id:`theory-sh-chain-ex5`,kind:`choice`,title:`After it passes`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── ok.py
# ok.py contents:
#   print("passed")
if python3 ok.py; then
  echo "next"
fi`,output:`passed
next
`,choices:[`passed`,`passed
next`,`next`],answer:`passed
next`,feedback:{passed:`Did you think a program that ends without sys.exit is not a success (0)?`,next:`Did you think the command after if only checks the condition and its output is not shown?`},explanation:`python3 ok.py after if really runs too, so passed is printed. A program that runs to the end without errors has exit code 0, so next inside then is printed as well.`,card:`if-pipe`},{type:`explain`,id:`pipe-status`,title:`Which exit code a chained line looks at`,body:"`&&` and `||` are read from left to right, and each always looks at the exit code of the last command actually run before it. So in `true || echo A && echo B`, even though `||` skips echo A, `&&` sees the success of true and runs B. By default, the exit code of a pipe `A | B` is that of the last command B, so even if A fails, it is 0 when B succeeds. Turn on `set -o pipefail` and if any command in the pipe fails, that failure code becomes the pipe's exit code (if several fail, the last one to fail).",code:`# ~/  ← current directory
true || echo "A" && echo "B"
cat no.txt | sort
echo "code $?"
set -o pipefail
cat no.txt | sort
echo "code $?"`,trace:['`true || echo "A" && echo "B"` → true succeeds, so echo "A" is skipped, and `&&` sees the success of true, the last command run → **B**',"`cat no.txt | sort` → cat fails and prints an error, but sort gets empty input and succeeds → **cat: no.txt: No such file or directory**",'`echo "code $?"` → the pipe\'s exit code is that of the last command, sort → **code 0**',"`set -o pipefail` → turns on counting failures inside a pipe as the pipe's result. No output","`cat no.txt | sort` → the same error → **cat: no.txt: No such file or directory**",'`echo "code $?"` → now cat\'s failure code is the result → **code 1**'],output:`B
cat: no.txt: No such file or directory
code 0
cat: no.txt: No such file or directory
code 1
`,mistake:"Thinking the whole line fails when the first command in a pipe fails. If the last command succeeds, it is 0 and the part after `&&` runs, so turn on `set -o pipefail` to catch earlier failures too.",in_code:"`set -o pipefail` or `set -euo pipefail` at the top of an AI-made script is a setting that keeps you from missing a failure early in a pipe like `grep … | sort`. To turn it off, use `set +o pipefail`."},{type:`example`,id:`theory-sh-chain-ex6`,kind:`choice`,title:`A job run while logging`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── a.py
# a.py contents:
#   import sys
#   print("half done")
#   sys.exit(3)
python3 a.py | tee a.log && echo "done"
set -o pipefail
python3 a.py | tee a.log && echo "done"`,output:`half done
done
half done
`,choices:[`half done
done
half done`,`half done
done
half done
done`,`half done
half done`],answer:`half done
done
half done`,feedback:{"half done\ndone\nhalf done\ndone":`Did you think the pipe still succeeds when the last command, tee, succeeds even with set -o pipefail on?`,"half done\nhalf done":`Did you think the pipe's exit code follows python3's 3, so && blocks even before pipefail is on?`},explanation:`On the first line the last command, tee, succeeds, so the pipe's exit code is 0 and done appears. After pipefail is on, python3's failure code 3 becomes the pipe's result, so && skips echo. Both times, tee shows half done on the screen.`,card:`pipe-status`},{type:`summary`,points:["A command leaves an exit code: 0 is success and non-zero is failure. `$?` is the code of the command just before.","`&&` runs the next command only if the previous one succeeded, `;` and line breaks always run it, and error messages appear either way.","`||` runs only if the previous one failed, and in `A && B || C`, C runs even when B fails.","If `cd` fails, the location stays the same, so chain with `cd folder && …` to be safe. A `*` with no matching names is passed as literal text.","`if command; then …; fi` looks at the exit code, while `|` runs both commands together with no condition.","`&&` and `||` look at the result of the last command run before them, and a pipe's exit code is that of its last command. `set -o pipefail` catches earlier failures too."]}],covers:{"sh-chain-01":[`and-semi`],"sh-chain-02":[`exit-code`,`or`],"sh-chain-03":[`and-semi`],"sh-chain-04":[`guard`,`and-semi`,`or`],"sh-chain-05":[`or`],"sh-chain-06":[`if-pipe`,`and-semi`,`or`],"sh-chain-07":[`or`,`and-semi`,`if-pipe`],"sh-chain-08":[`exit-code`,`and-semi`],"sh-chain-09":[`and-semi`,`or`,`if-pipe`],"sh-chain-10":[`or`,`and-semi`],"sh-chain-11":[`and-semi`,`guard`],"sh-chain-12":[`pipe-status`,`or`],"sh-chain-13":[`pipe-status`,`if-pipe`,`exit-code`],"sh-chain-14":[`exit-code`,`pipe-status`],"sh-chain-15":[`pipe-status`,`exit-code`,`if-pipe`]}},{id:`theory-sh-env`,version:3,concept_id:`sh-env`,title:`Environment variables and PATH`,minutes:20,level:`중급`,steps:[{type:`explain`,id:`vars`,title:`Creating and using variables`,body:"Create a variable with `name=value`. If there are spaces around `=`, the shell reads the name as a command and you get a 'command not found' error. Use it with `$name`: inside double quotes it becomes its value, but inside single quotes it stays as literal text. A variable you never created becomes an empty value without any error, so typos in names are hard to notice. Uppercase and lowercase letters also make different names.",code:`# ~/  ← current directory
city=busan
echo "city: $city"
echo "city: $ctiy"
city = seoul
echo "$city"`,trace:["`city=busan` → stores busan in a variable named city. No output",'`echo "city: $city"` → $city inside double quotes becomes its value → **city: busan**','`echo "city: $ctiy"` → ctiy, spelled differently, was never created, so it is empty → **city:**',"`city = seoul` → because of the spaces, the shell tries to run city as a command → **bash: city: command not found**",'`echo "$city"` → the value is unchanged → **busan**'],output:`city: busan
city: 
bash: city: command not found
busan
`,mistake:"Putting spaces around `=`, as in `city = seoul`. The shell splits words at spaces, so it reads city as a command name.",in_code:'A line like `OUT_DIR=build` at the top of an AI\'s script creates a variable, and `"$OUT_DIR"` further down uses its value. If the name differs by even one letter, it becomes empty, so check the spelling.'},{type:`example`,id:`theory-sh-env-ex1`,kind:`line`,title:`The line that prints cat`,prompt:`Choose the line below that prints cat.`,code:`# ~/  ← current directory
pet=cat
echo pet
echo '$pet'
echo "$Pet"
echo "$pet"`,output:`pet
$pet

cat
`,choices:[`2`,`3`,`4`,`5`,`6`],answer:`6`,check:{type:`prints`,target:`cat`},feedback:{2:`Did you think a line that stores a value in a variable also shows that value on the screen?`,3:`Did you think writing just the name, without $, gives the variable's value?`,4:`Did you think $pet inside single quotes also becomes its value?`,5:`Did you think the shell treats uppercase and lowercase in variable names as the same?`},explanation:`Line 2 only stores the value and prints nothing. Line 3 prints the text pet, line 4 is inside single quotes so it prints $pet as is, and Pet on line 5 is a different name that was never created, so it prints an empty line. Only line 6 prints cat.`,card:`vars`},{type:`explain`,id:`export`,title:`export to pass it to programs`,body:'A variable created with `name=value` is used only inside the current shell. When you run a program like `python3`, the shell starts a new program, and that program inherits only exported variables as environment variables. Use `export name=value`, or `export name` on a variable you already created, and programs you run after that can read the value. In Python, read an environment variable with `os.getenv("name", default)` or the equivalent `os.environ.get("name", default)`; if it is missing, the default is used.',code:`# ~/  ← current directory
# └── who.py
# who.py contents:
#   import os
#   print(os.getenv("ROLE", "unknown"))
ROLE=admin
python3 who.py
export ROLE=guest
python3 who.py`,trace:["`ROLE=admin` → creates a variable that exists only inside the shell","`python3 who.py` → the newly started Python does not get unexported variables → **unknown**","`export ROLE=guest` → changes the value to guest and marks it to be passed to programs run from now on","`python3 who.py` → now it gets it as an environment variable → **guest**"],output:`unknown
guest
`,mistake:"Thinking a program will get the value because the shell's `echo` shows it. With `echo` the shell puts in the value itself; a newly run program gets only exported variables.",in_code:"A line like `export MY_API_KEY=…` that an AI gives when it says 'set an environment variable' passes the value to programs you run in that terminal. It disappears when you close the terminal, so set it again in a new one."},{type:`example`,id:`theory-sh-env-ex2`,kind:`choice`,title:`A time zone variable`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── tz.py
# tz.py contents:
#   import os
#   print(os.getenv("ZONE", "UTC"))
ZONE=KST
python3 tz.py
echo "$ZONE"`,output:`UTC
KST
`,choices:[`UTC
KST`,`UTC`,`KST
KST`],answer:`UTC
KST`,feedback:{UTC:`Did you think the value is empty even in the shell's echo if it is not exported?`,"KST\nKST":`Did you think a newly run program gets a variable created in the shell just as it is?`},explanation:`ZONE=KST is a variable that exists only inside the shell, so python3 tz.py does not get it and prints the default, UTC. echo "$ZONE", where the shell puts in the value itself, shows KST.`,card:`export`},{type:`explain`,id:`one-shot`,title:`A variable in front of a command is for that command only`,body:"Put it right before a command, as in `name=value command`, and the value is passed as an environment variable to that one command only. Even if an exported value exists, that command uses the value you put in front, and the shell's variable does not change, so the next command gets the value from before (or nothing, if there was none). To keep using it, run `export name=value` first.",code:`# ~/  ← current directory
# └── who.py
# who.py contents:
#   import os
#   print(os.getenv("ROLE", "unknown"))
ROLE=admin python3 who.py
ROLE=guest python3 who.py
python3 who.py`,trace:["`ROLE=admin python3 who.py` → ROLE is admin for this run only → **admin**","`ROLE=guest python3 who.py` → guest for this run only → **guest**","`python3 who.py` → the values put in front do not stick → **unknown**"],output:`admin
guest
unknown
`,mistake:"Thinking a value put in front of a command for one run stays afterwards. It disappears when that command ends, and the shell's `$ROLE` is empty too.",in_code:"`DEBUG=1 python3 app.py` and `CUDA_VISIBLE_DEVICES=0 python3 train.py` from an AI use this form. They change a setting for that run only."},{type:`example`,id:`theory-sh-env-ex3`,kind:`choice`,title:`An exported value and a one-time value`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── tz.py
# tz.py contents:
#   import os
#   print(os.getenv("ZONE", "UTC"))
export ZONE=JST
ZONE=KST python3 tz.py
python3 tz.py`,output:`KST
JST
`,choices:[`KST
UTC`,`KST
KST`,`JST
JST`,`KST
JST`],answer:`KST
JST`,feedback:{"KST\nUTC":`Did you think the value in front of the command also erases the exported value when it ends?`,"KST\nKST":`Did you think the value in front of the command changes the shell's ZONE too?`,"JST\nJST":`Did you think a value in front of a command is ignored when an exported value exists?`},explanation:`ZONE=KST passes KST for that one run only. The python3 tz.py after it gets the exported JST as before.`,card:`one-shot`},{type:`explain`,id:`env-file`,title:`.env files are not read automatically`,body:"`.env` is a settings file of `name=value` lines, but neither the shell nor Python reads it automatically. `source .env` runs the file's lines in the current shell and creates variables, but does not export them, so programs still do not get them. Turn on `set -a` first and every variable created after that is exported automatically; turn it off again with `set +a`. `export $(cat .env)` is also used: the `$( )` part is replaced with the file's contents, giving `export name=value` (see the lesson on using command output).",code:`# ~/  ← current directory
# ├── .env
# └── db.py
# .env contents:
#   DB_NAME=blog_dev
# db.py contents:
#   import os
#   print(os.getenv("DB_NAME"))
source .env
echo "shell: $DB_NAME"
python3 db.py
set -a; source .env; set +a
python3 db.py`,trace:["`source .env` → runs the `DB_NAME=blog_dev` line from the file in the current shell, creating the variable",'`echo "shell: $DB_NAME"` → the shell has it → **shell: blog_dev**',"`python3 db.py` → it is not exported, so Python does not get it, and there is no default either → **None**","`set -a; source .env; set +a` → reads it again with automatic export on, then turns it off","`python3 db.py` → now it gets it → **blog_dev**"],output:`shell: blog_dev
None
blog_dev
`,mistake:"Thinking `source .env` alone makes programs get the values too. It only creates shell variables, so `python3` prints None.",in_code:"If AI-made Python code has `from dotenv import load_dotenv` and `load_dotenv()`, the code reads .env itself. Without those lines, you have to export the values before running it."},{type:`example`,id:`theory-sh-env-ex4`,kind:`choice`,title:`A color settings file`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# ├── .env
# └── paint.py
# .env contents:
#   COLOR=red
# paint.py contents:
#   import os
#   print(os.getenv("COLOR", "default"))
python3 paint.py
source .env
python3 paint.py
echo "$COLOR"`,output:`default
default
red
`,choices:[`default
default
red`,`default
default`,`red
red
red`,`default
red
red`],answer:`default
default
red`,feedback:{"default\ndefault":`Did you think source .env does not create a variable in the shell either?`,"red\nred\nred":`Did you think Python automatically reads the .env in the same folder?`,"default\nred\nred":`Did you think variables read with source are passed to programs automatically?`},explanation:`.env is not read automatically, so the first run prints default. source .env only creates a shell variable and does not export it, so the second run also prints default, and only the shell's echo shows red.`,card:`env-file`},{type:`explain`,id:`path`,title:`A bare command name is looked up in PATH`,body:'A command written as just a name, like `ls`, is looked up not in the current folder but in the folders listed in an environment variable called PATH. PATH is a list of folder paths joined with `:`, searched from the front, and the first match runs. The current folder is usually not in PATH, so run a program in the current folder with a path, as in `./hi`; a name containing `/` skips PATH and runs the file at that path directly. When adding a folder, write `export PATH="newfolder:$PATH"` so the original list stays at the end and basic commands do not disappear, and `which name` shows the path of the file found in PATH.',code:`# ~/  ← current directory
# └── bin/
#     └── hi*
# bin/hi contents:
#   #!/bin/bash
#   echo "good morning"
cd bin
hi
./hi
export PATH="$HOME/bin:$PATH"
which hi`,trace:["`# └── hi*` → the `*` after the name marks a file with run permission, and `#!/bin/bash` on its first line means it is a command file to run with bash (see the scripts lesson)","`cd bin` → moves into the folder that has hi","`hi` → the current folder is not in PATH → **bash: hi: command not found**","`./hi` → the path says it is hi in the current folder (.) → **good morning**",'`export PATH="$HOME/bin:$PATH"` → puts bin in home at the front of the list and keeps the original list after it',"`which hi` → now it is found in PATH → **/home/mina/bin/hi**"],output:`bash: hi: command not found
good morning
/home/mina/bin/hi
`,mistake:'Leaving out `:$PATH`, as in `export PATH="$HOME/bin"`. The original list is lost, and even basic commands like `ls` and `cat` become command not found.',in_code:`When an AI ends install instructions with 'add \`export PATH="$HOME/.local/bin:$PATH"\`', it means put the folder holding the newly installed tool into the search list.`},{type:`example`,id:`theory-sh-env-ex5`,kind:`line`,title:`The line that prints power on`,prompt:`Choose the line below that prints power on.`,code:`# ~/  ← current directory
# └── apps/
#     └── yo*
# apps/yo contents:
#   #!/bin/bash
#   echo "power on"
yo
apps/yo
cd apps
yo`,output:`bash: yo: command not found
power on
bash: yo: command not found
`,choices:[`7`,`8`,`10`],answer:`8`,check:{type:`prints`,target:`power on`},feedback:{7:`Did you think a bare name is searched for in every folder under home?`,10:`Did you think that once you are in the program's folder, the name alone runs it?`},explanation:`apps/yo on line 8 is a path with /, so it skips PATH and runs that file directly. yo on lines 7 and 10 is looked up only in PATH, and apps is not in PATH, so both give command not found.`,card:`path`},{type:`explain`,id:`export-keep`,title:`Once exported, it keeps being passed`,body:"`export` marks a variable as 'also pass this to newly run programs', so if you later change just the value with `name=value`, the mark stays and the new value is passed. Conversely, a variable that was never exported is not passed to programs no matter how many times you change its value. PATH is an environment variable inherited when the terminal opens, so it is already exported. So even if you change it without `export`, as in `PATH=\"newfolder:$PATH\"`, the list the shell searches for commands changes right away, and programs run after that get the changed PATH too.",code:`# ~/  ← current directory
# ├── bin/
# │   └── hi*
# └── who.py
# bin/hi contents:
#   #!/bin/bash
#   echo "hello"
# who.py contents:
#   import os
#   print(os.getenv("ROLE", "unknown"))
export ROLE=admin
ROLE=guest
python3 who.py
PATH="$HOME/bin:$PATH"
hi
which hi`,trace:["`export ROLE=admin` → creates ROLE and marks it to be passed to programs","`ROLE=guest` → changes only the value, without export. The mark stays","`python3 who.py` → the changed value is passed → **guest**",'`PATH="$HOME/bin:$PATH"` → puts bin in home at the front of PATH without export',"`hi` → the shell looks in the changed PATH → **hello**","`which hi` → which is also a program the shell runs, so it gets the changed PATH → **/home/mina/bin/hi**"],output:`guest
hello
/home/mina/bin/hi
`,mistake:"Thinking that changing `PATH=…` without export only applies inside the shell and is not passed to programs. PATH is exported from the start, so changing only the value makes both the shell and programs run afterwards use the new value.",in_code:"`source .venv/bin/activate`, which turns on a virtual environment, also puts the virtual environment's folder at the front of PATH (see the Python run environment lesson). PATH is already an environment variable, so after activating, `python3` inside a script run with `bash run.sh` also uses the virtual environment's one."},{type:`example`,id:`theory-sh-env-ex7`,kind:`choice`,title:`Storing the mood variable again`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── mood.py
# mood.py contents:
#   import os
#   print(os.getenv("MOOD", "okay"))
export MOOD=good
MOOD=bad
python3 mood.py`,output:`bad
`,choices:[`good`,`okay`,`bad`],answer:`bad`,feedback:{good:`Did you think a value changed without export after exporting is not passed, and the value at export time is passed instead?`,okay:`Did you think storing a value again without export removes the export mark?`},explanation:`export MOOD=good marks MOOD to be passed to programs, and the mark stays even when only the value changes with MOOD=bad. So python3 mood.py gets the changed value, bad.`,card:`export-keep`},{type:`explain`,id:`default`,title:`A default for when it is empty`,body:"`${name}` is the same as `$name`, but the braces make the end of the name clear and let you add a rule after it. `${user:-guest}` uses guest if user is missing or empty and its value otherwise, and `${user:=guest}` uses the same value and also stores guest in the empty user. Without the colon, `${user-guest}` uses the default only when the variable does not exist at all, so an empty value stays empty, and `${user:+member}` does the opposite: it becomes member only when there is a value. Without braces, `$nick:-guest` just adds the text `:-guest` after the value.",code:`# ~/  ← current directory
user=
echo "[\${user:-guest}] [\${user-guest}]"
echo "[\${user:=guest}] [$user]"
echo "[\${user:+member}]"
echo "[$nick:-guest]"`,trace:["`user=` → creates user but leaves its value empty",'`echo "[${user:-guest}] [${user-guest}]"` → the first is empty, so guest; the second has no colon, so the empty value stays → **[guest] []**','`echo "[${user:=guest}] [$user]"` → uses guest and stores it in user, so the following `$user` is too → **[guest] [guest]**','`echo "[${user:+member}]"` → now it has a value, so it becomes member → **[member]**','`echo "[$nick:-guest]"` → no braces, so the text is added as is after the empty $nick → **[:-guest]**'],output:`[guest] []
[guest] [guest]
[member]
[:-guest]
`,mistake:"Thinking `${user-guest}` also uses the default for an empty value. Without the colon, it applies only when the variable does not exist at all. To replace empty values too, use `:-`.",in_code:"`LEVEL=\"${LOG_LEVEL:-info}\"` in an AI-written script means 'the value of the LOG_LEVEL environment variable if it exists, or info if it is missing or empty'. It is set up so you can change it when running, as in `LOG_LEVEL=debug bash run.sh`."},{type:`example`,id:`theory-sh-env-ex6`,kind:`choice`,title:`Default colors`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
color=
echo "1:\${color:-white}"
color=black
echo "2:\${color:-white}"
echo "3:\${shade-gray}"`,output:`1:white
2:black
3:gray
`,choices:[`1:white
2:black
3:gray`,`1:
2:black
3:gray`,`1:white
2:white
3:gray`,`1:white
2:black
3:`],answer:`1:white
2:black
3:gray`,feedback:{"1:\n2:black\n3:gray":`Did you think :- uses the default only when the variable does not exist at all?`,"1:white\n2:white\n3:gray":`Did you think :- always uses the default even when there is a value?`,"1:white\n2:black\n3:":`Did you think - without a colon never uses the default?`},explanation:`While color is empty, :- uses white; after black is stored, it uses that value. shade was never created, so even - without a colon uses gray.`,card:`default`},{type:`explain`,id:`set-u`,title:`set -u stops at missing variables`,body:"The shell turns a variable you never created into an empty value without an error, so typos in names slip by silently. Turn on `set -u` and the moment you use such a variable, you get an 'unbound variable' error and that command does not run. In a script, the script stops right there; if you typed it in the terminal, only that command is skipped. A variable holding an empty value, like `x=`, or a use with a default, like `${name:-default}`, is not an error, and `set +u` turns it off again.",code:`# ~/  ← current directory
city=busan
echo "[$ctiy]"
set -u
echo "[$city] [\${ctiy:-none}]"
echo "[$ctiy]"`,trace:["`city=busan` → stores busan in city",'`echo "[$ctiy]"` → ctiy, spelled differently, was never created, so it is empty → **[]**',"`set -u` → turns on treating the use of never-created variables as an error. No output",'`echo "[$city] [${ctiy:-none}]"` → city as is, and ctiy with a default gives no error → **[busan] [none]**','`echo "[$ctiy]"` → this time you get an error instead of an empty value, and echo does not run → **bash: ctiy: unbound variable**'],output:`[]
[busan] [none]
bash: ctiy: unbound variable
`,mistake:"Thinking that with `set -u` on, a variable holding an empty value also gives an error. A variable you stored, like `x=`, is used as an empty value; the error happens only when you use a variable that was never created.",in_code:'`set -u` (or `set -euo pipefail`) at the top of an AI-made script is a safety catch that stops right away instead of letting a variable-name typo pass as an empty value. In such scripts, environment variables that may be missing are used with a default, as in `"${LOG_DIR:-logs}"`.'},{type:`example`,id:`theory-sh-env-ex8`,kind:`line`,title:`The line that gives an error`,prompt:`Choose the line below that prints the unbound variable error.`,code:`# ~/  ← current directory
set -u
item=
echo "[$item]"
echo "[\${unit:-pcs}]"
echo "[$unit]"`,output:`[]
[pcs]
bash: unit: unbound variable
`,choices:[`4`,`5`,`6`],answer:`6`,check:{type:`prints`,target:`bash: unit: unbound variable`},feedback:{4:`Did you think that with set -u on, a variable holding an empty value also gives an error?`,5:`Did you think that with set -u on, a use with a default also gives an error?`},explanation:`item on line 4 is a variable holding an empty value, so [] appears without an error. Line 5 uses a default, so [pcs] appears, and only line 6, which uses the never-created unit as is, gives the error.`,card:`set-u`},{type:`summary`,points:["Create with `name=value` (no spaces) and use with `$name`. A missing name is an empty value without an error, but with `set -u` on it stops with an error.","A newly run program gets only exported environment variables. Export with `export name=value`.","`name=value command` passes the value to that one command only and leaves nothing in the shell.","`.env` is not read automatically, and `source` alone does not export. Export it as in `set -a; source .env; set +a`.","A bare command name is looked up in PATH's folders from the front, and one in the current folder runs as `./name`. When changing PATH, keep `:$PATH`.","`${name:-default}` uses the default when missing or empty, `:=` also stores it, and `-` without a colon applies only when it does not exist at all.","A variable exported once keeps being passed even when only its value changes, and PATH is exported from the start, so `PATH=…` alone changes it for both the shell and programs."]}],covers:{"sh-env-01":[`vars`],"sh-env-02":[`export`],"sh-env-03":[`path`],"sh-env-04":[`env-file`,`export`],"sh-env-05":[`one-shot`],"sh-env-06":[`default`],"sh-env-07":[`default`,`vars`],"sh-env-08":[`one-shot`,`export`,`vars`],"sh-env-09":[`export`,`default`,`vars`],"sh-env-10":[`path`],"sh-env-11":[`path`,`vars`],"sh-env-12":[`env-file`,`export`,`vars`],"sh-env-13":[`export-keep`,`export`,`path`],"sh-env-14":[`set-u`,`default`,`vars`],"sh-env-15":[`default`,`set-u`,`vars`,`export`]}},{id:`theory-sh-script`,version:3,concept_id:`sh-script`,title:`Running scripts`,minutes:17,level:`심화`,steps:[{type:`explain`,id:`bash-file`,title:`Running commands written in a file with bash`,body:"Writing several command lines in a file and running them all at once is called a script (its name usually ends in `.sh`). `bash file.sh` runs the file's lines with bash from the top. Words after the file name, separated by spaces, are passed as arguments, and inside the script `$1` is the first argument and `$2` the second. If you do not give an argument, that slot is empty without any error, and the arguments are received fresh on every run.",code:`# ~/  ← current directory
# └── order.sh
# order.sh contents:
#   echo "$1: $2 cups"
bash order.sh latte 2
bash order.sh tea`,trace:["`# order.sh contents:` → order.sh holds a single echo line","`bash order.sh latte 2` → $1 is latte and $2 is 2 → **latte: 2 cups**","`bash order.sh tea` → there is no second argument, so $2 is empty → **tea:  cups**"],output:`latte: 2 cups
tea:  cups
`,mistake:`Thinking the arguments from the previous run stay for the next run. They are received fresh each time, so any slot you do not fill is empty.`,in_code:"When an AI says 'run it like bash deploy.sh staging', staging goes into `$1` inside the script. A line near the top of the script, like `env=$1`, takes that value and uses it."},{type:`example`,id:`theory-sh-script-ex1`,kind:`choice`,title:`Swapping the order`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── swap.sh
# swap.sh contents:
#   echo "$2-$1"
bash swap.sh one two three`,output:`two-one
`,choices:[`two-one three`,`one-two`,`two-one`,`three-two`],answer:`two-one`,feedback:{"two-one three":`Did you think leftover arguments the script does not use are printed at the end too?`,"one-two":`Did you think $1 and $2 take arguments in the order they are written in the script?`,"three-two":`Did you think $1 and $2 are shifted by one and point to the second argument two and the third argument three?`},explanation:`$1 is the first argument, one, and $2 is the second argument, two. echo "$2-$1" becomes two-one, and the unused three is not printed.`,card:`bash-file`},{type:`explain`,id:`all-args`,title:`Argument count and all arguments`,body:'Inside a script, `$#` is the number of arguments received and `"$@"` is all of them. `"New York"`, passed in quotes, counts as one argument even with a space. Wrapped in double quotes, `"$@"` expands the arguments one by one exactly as they were split, but an unquoted `$@` is split again at spaces. So to repeat for each argument, write `for a in "$@"; do …; done`.',code:`# ~/  ← current directory
# └── pick.sh
# pick.sh contents:
#   echo "$# args"
#   printf '<%s>\\n' "$@"
#   printf '<%s>\\n' $@
bash pick.sh "New York" Paris`,trace:['`bash pick.sh "New York" Paris` → the quoted New York is one argument and Paris is another','`echo "$# args"` → the number of arguments → **2 args**',`\`printf '<%s>\\n' "$@"\` → the arguments exactly as split → **<New York>**, **<Paris>**`,"`printf '<%s>\\n' $@` → without quotes, they are split again at the space → **<New>**, **<York>**, **<Paris>**"],output:`2 args
<New York>
<Paris>
<New>
<York>
<Paris>
`,mistake:"Thinking an unquoted `$@` also passes the arguments exactly as received. An argument with a space gets split, changing the count.",in_code:'`python3 main.py "$@"` in an AI-written wrapper script passes the received arguments straight to Python. The double quotes are what keep a file name with spaces as one argument.'},{type:`example`,id:`theory-sh-script-ex2`,kind:`choice`,title:`Counting arguments`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── count.sh
# count.sh contents:
#   echo "$# $1"
bash count.sh "a b" c 'd e'`,output:`3 a b
`,choices:[`5 a`,`3 a b`,`4 a b`,`3 "a b"`],answer:`3 a b`,feedback:{"5 a":`Did you think a quoted value is also counted as separate arguments at each space?`,"4 a b":`Did you think 'd e' in single quotes is not grouped into one?`,'3 "a b"':`Did you think the shell passes the quotes to the script instead of removing them?`},explanation:`a b in double quotes and d e in single quotes are one argument each, so with c there are three. $1 is the first argument, a b, and the shell removes the quotes before passing it.`,card:`all-args`},{type:`explain`,id:`shift-zero`,title:`$0 and shift`,body:'Inside a script run with `bash file`, `$0` is the script path exactly as you typed it to run it (run it with `bash tools/greet.sh` and it is tools/greet.sh). `$0` is not an argument, so `$#` does not count it. `shift` drops the first argument and moves the rest forward by one, so the original `$2` becomes `$1` and `$#` goes down by 1. If there are no arguments at all, shift has nothing to drop, so it fails and changes nothing. So a common pattern is to take out the first argument, `shift`, and pass the remaining arguments all at once with `"$@"`.',code:`# ~/  ← current directory
# └── tools/
#     └── greet.sh
# tools/greet.sh contents:
#   echo "name: $0"
#   echo "$# $1"
#   shift
#   echo "$# $1"
bash tools/greet.sh apple pear plum`,trace:["`bash tools/greet.sh apple pear plum` → runs it with three arguments",'`echo "name: $0"` → the path exactly as typed to run it → **name: tools/greet.sh**','`echo "$# $1"` → the argument count and the first argument → **3 apple**',"`shift` → drops apple and moves pear and plum forward by one",'`echo "$# $1"` → now the first argument is pear and the count is 2 → **2 pear**'],output:`name: tools/greet.sh
3 apple
2 pear
`,mistake:"Thinking `$1` is still the original first argument after `shift`. shift moves the arguments forward by one, so the original second argument becomes `$1` and `$#` also drops by one.",in_code:'`cmd=$1; shift` in an AI-written script takes the first argument out as the name of the task and passes the rest to the next command with `"$@"`. A usage message like `echo "usage: $0 file"` shows the name exactly as you typed it to run the script.'},{type:`example`,id:`theory-sh-script-ex7`,kind:`choice`,title:`Shifting the menu arguments`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── app/
#     └── menu.sh
# app/menu.sh contents:
#   shift
#   echo "$0 $# $1"
bash app/menu.sh ramen sushi tofu`,output:`app/menu.sh 2 sushi
`,choices:[`menu.sh 2 sushi`,`app/menu.sh 2 sushi`,`app/menu.sh 2 ramen`,`app/menu.sh 3 sushi`],answer:`app/menu.sh 2 sushi`,feedback:{"menu.sh 2 sushi":`Did you think $0 holds only the file name, without the path?`,"app/menu.sh 2 ramen":`Did you think $1 is still the original first argument after shift?`,"app/menu.sh 3 sushi":`Did you think $# stays at the original argument count even after shift?`},explanation:`shift drops the first argument, ramen, and moves the rest forward, so $1 becomes sushi and $# becomes 2. $0 is not an argument, so regardless of shift it stays the path typed to run it, app/menu.sh.`,card:`shift-zero`},{type:`explain`,id:`exec`,title:`Running directly with ./ needs run permission`,body:"To run a file directly like a program, as in `./tick.sh`, it needs run permission; without it you get 'Permission denied'. `chmod +x file` gives run permission, and `#!/bin/bash` on the first line of a script says to run this file with bash when it is run directly. If you have bash read the file, as in `bash tick.sh`, it does not need run permission. A bare `tick.sh` is looked up only in PATH, so it gives 'command not found' even if it is in the current folder.",code:`# ~/  ← current directory
# └── tick.sh
# tick.sh contents:
#   #!/bin/bash
#   echo "tick tock"
./tick.sh
bash tick.sh
chmod +x tick.sh
./tick.sh`,trace:["`./tick.sh` → no run permission → **bash: ./tick.sh: Permission denied**","`bash tick.sh` → bash reads and runs the file (needs read permission, not execute permission) → **tick tock**","`chmod +x tick.sh` → gives run permission. In the starting state picture this is shown by a `*` after the name","`./tick.sh` → now it sees `#!/bin/bash` on the first line and runs it with bash → **tick tock**"],output:`bash: ./tick.sh: Permission denied
tick tock
tick tock
`,mistake:"Thinking the file is broken when you see Permission denied. It just lacks run permission, so check its contents and then give it `chmod +x` or run it with `bash file`.",in_code:"When an AI says 'chmod +x install.sh, then ./install.sh', these are the two steps. In zsh on macOS, the same error looks like `zsh: permission denied: ./tick.sh`."},{type:`example`,id:`theory-sh-script-ex3`,kind:`line`,title:`The line that prints B ran`,prompt:`Choose the line below that prints B ran.`,code:`# ~/
# └── kit/  ← current directory
#     └── b.sh
# kit/b.sh contents:
#   #!/bin/bash
#   echo "B ran"
b.sh
./b.sh
bash b.sh`,output:`bash: b.sh: command not found
bash: ./b.sh: Permission denied
B ran
`,choices:[`7`,`8`,`9`],answer:`9`,check:{type:`prints`,target:`B ran`},feedback:{7:`Did you think a script in the current folder runs with just its name?`,8:`Did you think running with ./ does not need run permission?`},explanation:`Line 7 is looked up only in PATH, so command not found; line 8 lacks execute permission, so Permission denied. On line 9 bash reads and runs the file, so B ran appears with read permission alone (no execute permission needed).`,card:`exec`},{type:`explain`,id:`where-run`,title:`Relative paths in a script follow where you ran it`,body:"A relative path inside a script, like `cat q.txt`, is looked up not in the folder holding the script file but in the current directory you ran the script from. Running it by path, as in `bash quiz/ask.sh`, does not change the current directory. So if a script uses files in its own folder, `cd` into that folder first and then run it. If that `cd` succeeds, the result is the same whether you join them with `&&` or `;`.",code:`# ~/  ← current directory
# └── quiz/
#     ├── ask.sh
#     └── q.txt
# quiz/ask.sh contents:
#   cat q.txt
# quiz/q.txt contents:
#   What is 1+1?
bash quiz/ask.sh
cd quiz && bash ask.sh`,trace:["`bash quiz/ask.sh` → it ran from home, so cat looks for q.txt in home → **cat: q.txt: No such file or directory**","`cd quiz && bash ask.sh` → it runs after moving to quiz → **What is 1+1?**"],output:`cat: q.txt: No such file or directory
What is 1+1?
`,mistake:`Thinking a script runs in the folder where its file is. The reference point is always the terminal's current directory.`,in_code:"'Run this from the project folder' in an AI-made project README is because of this rule. If a script gives 'No such file or directory', check `pwd` first."},{type:`example`,id:`theory-sh-script-ex4`,kind:`choice`,title:`Inside and outside messages`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# ├── a/
# │   ├── go.sh
# │   └── msg.txt
# └── msg.txt
# a/go.sh contents:
#   cat msg.txt
# a/msg.txt contents:
#   inside
# msg.txt contents:
#   outside
bash a/go.sh`,output:`outside
`,choices:[`cat: msg.txt: No such file or directory`,`inside`,`outside`],answer:`outside`,feedback:{"cat: msg.txt: No such file or directory":`Did you think a script run by path cannot find any file given by a relative path?`,inside:`Did you think relative paths inside a script are based on the folder holding the script file?`},explanation:`Even when run as bash a/go.sh, the current directory stays home. So cat msg.txt reads msg.txt in home and prints outside.`,card:`where-run`},{type:`explain`,id:`source`,title:`source runs it in the current shell`,body:"`bash file`, `sh file` and `./file` all start a new shell (a child shell) and run the script inside it. A `cd` or variable inside the script changes only within that shell, and when the script ends they disappear along with it. `source file` or `. file` runs the lines one by one in the current shell, so moves and variables stay. That is why `source .venv/bin/activate`, which turns on a virtual environment, uses source.",code:`# ~/  ← current directory
# ├── go.sh
# └── work/
# go.sh contents:
#   cd work
#   STEP=2
bash go.sh
pwd
echo "[$STEP]"
source go.sh
pwd
echo "[$STEP]"`,trace:["`bash go.sh` → the child shell moves to work and creates STEP, but both vanish when it ends","`pwd` → my shell is unchanged → **/home/mina**",'`echo "[$STEP]"` → **[]**',"`source go.sh` → runs the two lines in the current shell","`pwd` → **/home/mina/work**",'`echo "[$STEP]"` → **[2]**'],output:`/home/mina
[]
/home/mina/work
[2]
`,mistake:"Thinking that running `bash go.sh` lets the `cd` inside the script change your terminal's location too. Only the child shell's location changes, and it disappears when it ends.",in_code:"When an AI says 'run `source ~/.bashrc`', it also means re-read the settings file in the current shell so you can use the changed PATH right away. In zsh on macOS, the `.` command looks up a name without `/` only in PATH, so add a path, as in `. ./go.sh`."},{type:`example`,id:`theory-sh-script-ex5`,kind:`choice`,title:`Variables inside and outside`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── set.sh
# set.sh contents:
#   LEVEL=high
#   echo "in: $LEVEL"
bash set.sh
echo "out: $LEVEL"
. ./set.sh
echo "out: $LEVEL"`,output:`in: high
out: 
in: high
out: high
`,choices:[`in: high
out: high
in: high
out: high`,`in: high
out:
in: high
out: high`,`in: high
out:
in: high
out:`],answer:`in: high
out:
in: high
out: high`,feedback:{"in: high\nout: high\nin: high\nout: high":`Did you think a variable from a script run with bash also stays in the current shell?`,"in: high\nout:\nin: high\nout:":`Did you think . ./set.sh also runs in a new shell, like bash?`},explanation:`bash set.sh runs in a child shell, so LEVEL disappears when it ends and the first out: is empty. . ./set.sh is the same as source, so LEVEL stays in the current shell and the second time out: high appears.`,card:`source`},{type:`explain`,id:`exit-e`,title:`A script's success or failure, and -e`,body:"A script's exit code is the exit code of the last command it ran. So even if a middle line fails, the script ends as a success (0) if the last line succeeds. Run it with `bash -e file`, or put `set -e` at the top of the script, and it stops the moment a command fails and ends as a failure. Turning on `set -e` in your current shell does not apply to scripts it starts.",code:`# ~/  ← current directory
# └── job.sh
# job.sh contents:
#   cat none.txt
#   echo "wrap up"
bash job.sh; echo "code $?"
bash -e job.sh; echo "code $?"`,trace:['`bash job.sh; echo "code $?"` → even though cat fails, the next line wrap up runs and that echo succeeds → after the error, **wrap up**, **code 0**','`bash -e job.sh; echo "code $?"` → stops the moment cat fails, skipping wrap up → after the error, **code 1**'],output:`cat: none.txt: No such file or directory
wrap up
code 0
cat: none.txt: No such file or directory
code 1
`,mistake:`Thinking the script ended as a failure because an error message appeared in the middle. If the last command succeeds, the exit code is 0.`,in_code:"`set -e` (or `set -euo pipefail`) at the top of an AI-made script is a safety catch that stops right away if any step fails."},{type:`example`,id:`theory-sh-script-ex6`,kind:`choice`,title:`A script whose last line fails`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── two.sh
# two.sh contents:
#   echo "step 1"
#   cat x.txt
bash two.sh && echo "next"`,output:`step 1
cat: x.txt: No such file or directory
`,choices:[`cat: x.txt: No such file or directory`,`step 1
cat: x.txt: No such file or directory
next`,`step 1
cat: x.txt: No such file or directory`,`step 1`],answer:`step 1
cat: x.txt: No such file or directory`,feedback:{"cat: x.txt: No such file or directory":`Did you think a script with a failing line does not run from the start at all?`,"step 1\ncat: x.txt: No such file or directory\nnext":`Did you think a script succeeds if even one command inside it succeeds?`,"step 1":`Did you think error messages from inside a script do not appear on the screen?`},explanation:`The script prints step 1 and then fails at cat, and that cat is the last command, so the script ends as a failure too. So && skips next.`,card:`exit-e`},{type:`summary`,points:["Run it with `bash file.sh args…` and `$1`, `$2` are the arguments; arguments you do not give are empty.",'`$#` is the argument count and `"$@"` is every argument exactly as split. An unquoted `$@` is split again at spaces.',"Running directly with `./file` needs `chmod +x`, and a bare name is looked up only in PATH.",`Relative paths in a script are based on the current directory you ran the script from.`,"`bash`, `sh` and `./` run in a child shell, while `source` and `.` run in the current shell, so moves and variables stay.","A script's exit code is that of its last command, and `bash -e` or `set -e` stops at the first failure.","`$0` is the script path typed to run it, and `shift` moves the arguments forward by one, reducing `$#` too."]}],covers:{"sh-script-01":[`bash-file`],"sh-script-02":[`exec`],"sh-script-03":[`where-run`],"sh-script-04":[`source`],"sh-script-05":[`all-args`],"sh-script-06":[`exit-e`],"sh-script-07":[`bash-file`,`all-args`],"sh-script-08":[`source`,`exec`,`where-run`],"sh-script-09":[`exit-e`],"sh-script-10":[`bash-file`,`all-args`],"sh-script-11":[`source`],"sh-script-12":[`shift-zero`,`all-args`],"sh-script-13":[`source`,`where-run`],"sh-script-14":[`bash-file`,`shift-zero`,`all-args`]}},{id:`theory-sh-python`,version:3,concept_id:`sh-python`,title:`The Python run environment`,minutes:16,level:`심화`,steps:[{type:`explain`,id:`py-cwd`,title:`Python's current directory is the terminal's`,body:'`python3 file.py` runs that Python file. Even if you give the file by path, as in `tool/where.py`, the current directory (working folder) Python works in stays the terminal\'s current directory. `os.getcwd()` tells you that location, and relative paths in the code, like `open("data.txt")`, are looked up there too. So code that opens files by relative path may succeed or fail depending on where you run it.',code:`# ~/  ← current directory
# └── tool/
#     ├── where.py
#     └── words.txt
# tool/where.py contents:
#   import os
#   print(os.getcwd())
#   print(sorted(os.listdir(".")))
python3 tool/where.py
cd tool
python3 where.py`,trace:["`# tool/where.py contents:` → code that prints the current directory and a sorted list of the names in it (`.`)","`python3 tool/where.py` → it ran by path from home, so Python's current directory is home too → **/home/mina**, **['tool']**","`cd tool` → the terminal moves to tool","`python3 where.py` → this time tool is the current directory → **/home/mina/tool**, **['where.py', 'words.txt']**"],output:`/home/mina
['tool']
/home/mina/tool
['where.py', 'words.txt']
`,mistake:"Thinking the folder holding the script file is Python's current directory. Even when run as `python3 tool/where.py`, the reference point is the terminal's current directory.",in_code:'If `pd.read_csv("data/input.csv")` in AI-made code raises FileNotFoundError, suspect where you ran it before the code. `cd` to the folder the instructions mention before running, or check your location with `pwd`.'},{type:`example`,id:`theory-sh-python-ex1`,kind:`choice`,title:`Two n.txt files`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# ├── lab/
# │   ├── calc.py
# │   └── n.txt
# └── n.txt
# lab/calc.py contents:
#   print(open("n.txt").read())
# lab/n.txt contents:
#   7
# n.txt contents:
#   3
python3 lab/calc.py`,output:`3
`,choices:[`3`,`FileNotFoundError: [Errno 2] No such file or directory: 'n.txt'`,`7`],answer:`3`,feedback:{"FileNotFoundError: [Errno 2] No such file or directory: 'n.txt'":`Did you think Python run by path cannot find any file given by a relative path?`,7:`Did you think Python looks for the file in the lab folder where the script file is?`},explanation:`Even when run as python3 lab/calc.py, Python's current directory is home. So open("n.txt") opens n.txt in home and prints 3.`,card:`py-cwd`},{type:`explain`,id:`argv`,title:`Command-line arguments come in sys.argv`,body:'Words after the file name, as in `python3 file.py value1 value2`, are passed to the program as arguments. In Python, `sys.argv` is that list: `sys.argv[0]` is the file name and `sys.argv[1:]` are the arguments. The shell splits at spaces first, so a value with spaces becomes one argument only if you wrap it in `"…"` or protect the space with `\\ `. The shell handles and removes the quotes and `\\`, so only the values reach the program.',code:`# ~/  ← current directory
# └── argv.py
# argv.py contents:
#   import sys
#   for a in sys.argv[1:]:
#       print("arg:", a)
python3 argv.py Paris "Los Angeles"
python3 argv.py San\\ Diego`,trace:["`# argv.py contents:` → prints each argument except the file name, one at a time, with 'arg:'",'`python3 argv.py Paris "Los Angeles"` → the quotes keep the space together, so there are two arguments → **arg: Paris**, **arg: Los Angeles**',"`python3 argv.py San\\ Diego` → `\\` makes the space an ordinary character, so it is one argument → **arg: San Diego**"],output:`arg: Paris
arg: Los Angeles
arg: San Diego
`,mistake:'Removing the quotes from `--city "New York"` in an AI\'s command because they look unnecessary. Without them it splits into two arguments, New and York, and the program gets only half the value.',in_code:'In an AI-made tool like `python3 resize.py --width 800 "my photo.jpg"`, options and values are all arguments split at spaces too. Only the file name with a space is wrapped in quotes.'},{type:`example`,id:`theory-sh-python-ex2`,kind:`choice`,title:`Counting arguments`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── n.py
# n.py contents:
#   import sys
#   print(len(sys.argv))
python3 n.py "a b" c\\ d e f`,output:`5
`,choices:[`4`,`5`,`6`,`7`],answer:`5`,feedback:{4:`Did you think the file name is not included in sys.argv?`,6:`Did you think one of the values grouped with quotes or \\ is split into two arguments at the space?`,7:`Did you think a b in quotes and c d joined with \\ are both split at each space?`},explanation:`The arguments are a b, c d, e and f, four of them, and sys.argv also has the file name n.py at the front. len() is the number of values in the list, so it is 5.`,card:`argv`},{type:`explain`,id:`argv-str`,title:`Arguments are text even when they look like numbers`,body:"An argument passed on the command line always arrives in `sys.argv` as a string (text), even if it looks like a number, like `2`. The shell passes words only as text, and Python stores them as received. So adding two arguments with `+` joins the text, and to calculate with numbers you must convert them to integers, as in `int(sys.argv[1])`. Give `int()` text that is not shaped like an integer, like `1.5` or `two`, and it stops with a ValueError.",code:`# ~/  ← current directory
# └── add.py
# add.py contents:
#   import sys
#   a = sys.argv[1]
#   b = sys.argv[2]
#   print(a + b)
#   print(int(a) + int(b))
python3 add.py 2 3`,trace:["`# add.py contents:` → prints the two arguments added as they are, then added after converting them to integers with int()","`python3 add.py 2 3` → a is the text 2 and b is the text 3, so `a + b` joins them into **23**; converted to integers and added, it is **5**"],output:`23
5
`,mistake:"Thinking the 2 and 3 in `python3 add.py 2 3` come in as numbers. Values in sys.argv are always strings, so adding gives 23; convert them with int() before calculating.",in_code:"In an AI-made tool, a line that wraps an argument in int() or float() as soon as it arrives, like `n = int(sys.argv[1])`, is this conversion. If that line raises a ValueError, check that you did not pass a non-number where a number belongs."},{type:`example`,id:`theory-sh-python-ex6`,kind:`choice`,title:`Adding two arguments`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── total.py
# total.py contents:
#   import sys
#   print(sys.argv[1] + sys.argv[2])
python3 total.py 10 5`,output:`105
`,choices:[`10 5`,`105`,`15`],answer:`105`,feedback:{"10 5":`Did you think the two arguments are joined with a space between them?`,15:`Did you think values in sys.argv come in as numbers and get added?`},explanation:`sys.argv[1] is the text 10 and sys.argv[2] is the text 5. + between text values joins them, so 105 appears.`,card:`argv-str`},{type:`explain`,id:`py-stderr`,title:`Warnings and errors go to standard error`,body:"`print()` writes to standard output by default, and `print(…, file=sys.stderr)` writes to standard error. Both show on the terminal screen, but `>` sends only standard output to a file (see the lesson on saving output). So if text stays on the screen after you saved to a file, it is usually standard error. Python's error report (Traceback) also goes to standard error.",code:`# ~/  ← current directory
# └── step.py
# step.py contents:
#   import sys
#   print("result 42")
#   print("warning: slow", file=sys.stderr)
python3 step.py > res.txt
cat res.txt
python3 step.py 2> /dev/null`,trace:["`python3 step.py > res.txt` → the result goes to the file, and only the warning on standard error reaches the screen → **warning: slow**","`cat res.txt` → **result 42**","`python3 step.py 2> /dev/null` → standard error is discarded, so only the result → **result 42**"],output:`warning: slow
result 42
result 42
`,mistake:"Thinking it was not saved because the 'warning' line stayed on the screen after `> res.txt`. `>` does not move standard error. To save both, use `> res.txt 2>&1`.",in_code:"AI-made training code often writes progress bars and warnings to standard error. That is why you keep seeing progress on the screen even with `python3 train.py > out.txt`."},{type:`example`,id:`theory-sh-python-ex3`,kind:`choice`,title:`A program that stopped midway`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── bad.py
# bad.py contents:
#   print("start")
#   print(int("one"))
python3 bad.py 2> err.txt
tail -n 1 err.txt`,output:`start
ValueError: invalid literal for int() with base 10: 'one'
`,choices:[`ValueError: invalid literal for int() with base 10: 'one'`,`start`,`start
ValueError: invalid literal for int() with base 10: 'one'`],answer:`start
ValueError: invalid literal for int() with base 10: 'one'`,feedback:{"ValueError: invalid literal for int() with base 10: 'one'":`Did you think that when an error happens, lines printed before it are not shown either?`,start:`Did you think the error report sent with 2> is not kept in the file and disappears?`},explanation:`start is standard output, so it appears on the screen, and the error report (Traceback) from int("one") is standard error, so it goes to err.txt. tail -n 1 shows its last line, the ValueError line.`,card:`py-stderr`},{type:`explain`,id:`venv`,title:`Activating a virtual environment changes python`,body:"`python3 -m venv env` creates a Python environment just for this project (a virtual environment) as a folder named env in the current folder (the hidden name `.venv` is also common). `source env/bin/activate` puts `env/bin` at the front of PATH, so afterwards bare `python`, `python3` and `pip` point to this environment's copies (so `pip install` after activating installs only into this environment). You can check which file runs with `which`, and `deactivate` turns it off and puts things back. While it is on, `$VIRTUAL_ENV` holds the environment folder's path, and inside Python `sys.prefix` is the location of the environment in use.",code:`# ~/proj/  ← current directory
python3 -m venv env
source env/bin/activate
echo "on: $VIRTUAL_ENV"
which python3
deactivate
echo "off: $VIRTUAL_ENV"`,trace:["`python3 -m venv env` → creates a virtual environment folder env inside proj. Its bin holds python, python3 and pip","`source env/bin/activate` → puts env/bin at the front of the current shell's PATH. It must change the current shell, so it runs with source",'`echo "on: $VIRTUAL_ENV"` → **on: /home/mina/proj/env**',"`which python3` → bare python3 is now the one inside the virtual environment → **/home/mina/proj/env/bin/python3**. python and pip also come from the same folder","`deactivate` → turns the virtual environment off",'`echo "off: $VIRTUAL_ENV"` → it is empty → **off:**'],output:`on: /home/mina/proj/env
/home/mina/proj/env/bin/python3
off:
`,mistake:"Thinking a virtual environment is on as soon as you create it. `python3 -m venv` only creates the folder; you must run `source …/activate` for the current shell's python to change.",in_code:"If you installed a package following an AI's instructions and still get ModuleNotFoundError, first check with `which python` whether the virtual environment is on. A new terminal starts with the virtual environment off."},{type:`example`,id:`theory-sh-python-ex4`,kind:`choice`,title:`pip after activating`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/web/  ← current directory
python3 -m venv venv
source venv/bin/activate
which pip3`,output:`/home/mina/web/venv/bin/pip3
`,choices:[`/usr/bin/pip3`,`/home/mina/web/venv/pip3`,`venv/bin/pip3`,`/home/mina/web/venv/bin/pip3`],answer:`/home/mina/web/venv/bin/pip3`,feedback:{"/usr/bin/pip3":`Did you think the system's original pip3 still runs after activating the virtual environment?`,"/home/mina/web/venv/pip3":`Did you think pip3 sits directly under the virtual environment folder?`,"venv/bin/pip3":`Did you think which shows a relative path from the current directory?`},explanation:`activate puts venv/bin at the front of PATH, so the bare pip3 inside the virtual environment is found first. which shows that file's full path from the top /.`,card:`venv`},{type:`explain`,id:`module`,title:`Running a package with python3 -m`,body:"When you run by file path, as in `python3 calc/cli.py`, Python uses the folder holding that file (calc) as the first place to look for modules (Python files you import). So `from calc import tax` in that file looks for calc inside calc and raises ModuleNotFoundError. `python3 -m calc.cli` uses the current directory as the place to look, and a dot (.) points to a module inside a package (a folder of modules). An empty `__init__.py` only marks a package and does not change where Python looks, and `touch file` is a command that creates such an empty file.",code:`# ~/  ← current directory
# └── calc/
#     ├── cli.py
#     └── tax.py
# calc/cli.py contents:
#   from calc import tax
#   print(tax.rate)
# calc/tax.py contents:
#   rate = 0.1
touch calc/__init__.py
python3 calc/cli.py
python3 -m calc.cli`,trace:["`touch calc/__init__.py` → creates an empty `__init__.py`. No output","`python3 calc/cli.py` → the first place to look is the calc folder, so calc is not found inside it → last line **ModuleNotFoundError: No module named 'calc'**","`python3 -m calc.cli` → finds cli in the calc package from the current directory (home) and runs it → **0.1**"],output:`Traceback (most recent call last):
  File "/home/mina/calc/cli.py", line 1, in <module>
    from calc import tax
ModuleNotFoundError: No module named 'calc'
0.1
`,mistake:"Thinking that when you get ModuleNotFoundError for a package in your own project folder, creating `__init__.py` is enough. Where Python looks is set by how you run it, so you must run it with `python3 -m`.",in_code:"If the README of an AI-made project has `-m`, as in `python -m src.cli` or `python -m pytest`, you must run it this way. After `-m`, drop the `.py` and replace the `/` in the path with `.`."},{type:`example`,id:`theory-sh-python-ex5`,kind:`choice`,title:`A module in the same folder`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── kit/
#     ├── a.py
#     └── b.py
# kit/a.py contents:
#   import b
#   print(b.n)
# kit/b.py contents:
#   n = 5
python3 kit/a.py`,output:`5
`,choices:[`ModuleNotFoundError: No module named 'kit'`,`5`,`ModuleNotFoundError: No module named 'b'`],answer:`5`,feedback:{"ModuleNotFoundError: No module named 'kit'":`Did you think import b looks in the kit package first?`,"ModuleNotFoundError: No module named 'b'":`Did you think that running by file path does not look for modules in the kit folder holding that file?`},explanation:`When run by file path, the kit folder holding that file is the first place to look for modules. So import b finds b.py inside kit and prints 5.`,card:`module`},{type:`summary`,points:["The current directory of `python3 file.py` is the terminal's current directory, so relative paths in the code are looked up there too.","Words after the file name arrive in `sys.argv[1:]`, and a value with spaces is grouped into one argument with quotes or `\\ `.","`print(…, file=sys.stderr)` and Tracebacks are standard error, so they stay on the screen even when you save with `>`.","Create a virtual environment with `python3 -m venv` and turn it on with `source …/bin/activate` so python and pip come from that environment; turn it off with `deactivate`.","Running by file path looks for modules in that file's folder, while `python3 -m package.module` looks in the current directory.","Values in `sys.argv` are strings even when they look like numbers, so convert them with `int()` to calculate."]}],covers:{"sh-python-01":[`py-cwd`],"sh-python-02":[`venv`],"sh-python-03":[`module`],"sh-python-04":[`argv`],"sh-python-05":[`py-stderr`],"sh-python-06":[`venv`],"sh-python-07":[`venv`,`py-cwd`],"sh-python-08":[`venv`],"sh-python-09":[`argv`],"sh-python-10":[`module`],"sh-python-11":[`py-cwd`],"sh-python-12":[`argv-str`,`argv`],"sh-python-13":[`module`,`py-cwd`],"sh-python-14":[`argv`,`argv-str`]}},{id:`theory-sh-text`,version:2,concept_id:`sh-text`,title:`Filtering logs and text`,minutes:13,level:`중급`,steps:[{type:`explain`,id:`grep-opts`,title:`Picking lines with grep`,body:"`grep pattern file` shows every line that contains the pattern (the command from the lesson on saving output). Add `-n` and each line gets its line number in the original file, counted from 1. `-i` ignores case, `-c` shows only the number of matching lines, and `-v` does the opposite, showing only lines without the pattern. Options can also be combined, as in `-in`.",code:`# ~/  ← current directory
# └── login.log
# login.log contents:
#   ok minsu
#   FAIL jiho
#   ok sora
#   fail jiho
grep -n FAIL login.log
grep -in fail login.log
grep -c ok login.log
grep -v ok login.log`,trace:["`grep -n FAIL login.log` → numbers the 2nd line, which contains FAIL → **2:FAIL jiho**. The 4th line, with lowercase fail, is left out","`grep -in fail login.log` → ignores case, so two lines → **2:FAIL jiho**, **4:fail jiho**","`grep -c ok login.log` → only the number of matching lines → **2**","`grep -v ok login.log` → only lines without ok → **FAIL jiho**, **fail jiho**"],output:`2:FAIL jiho
2:FAIL jiho
4:fail jiho
2
FAIL jiho
fail jiho
`,mistake:"Thinking the `-n` numbers are recounted within the filtered result. They are the original file's line numbers, so they come out as 2, 4 rather than 1, 2.",in_code:'`grep -n "Traceback" server.log`, which an AI gives you for finding the cause of an error, tells you the line number where the error starts. Look around that number and you will see the cause.'},{type:`example`,id:`theory-sh-text-ex1`,kind:`choice`,title:`Finding coffee on the menu`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── menu.txt
# menu.txt contents:
#   Coffee 4000
#   tea 3000
#   coffee bean
#   Juice 5000
grep -n coffee menu.txt`,output:`3:coffee bean
`,choices:[`3:coffee bean`,`1:coffee bean`,`coffee bean`,`1:Coffee 4000
3:coffee bean`],answer:`3:coffee bean`,feedback:{"1:coffee bean":`Did you think the -n number is recounted within the filtered lines?`,"coffee bean":`Did you think line numbers do not appear even with -n?`,"1:Coffee 4000\n3:coffee bean":`Did you think grep ignores case when searching?`},explanation:`grep without options is case-sensitive, so the 1st line, with Coffee, does not match. The matching line is the 3rd line of the original file, so it is 3:coffee bean.`,card:`grep-opts`},{type:`explain`,id:`grep-files`,title:`Several files add file names`,body:"Give grep two or more files and each matching line is shown with the name of the file it came from and a `:` in front. This is to tell which file it was found in, so it is not added when there is only one file, and `-h` leaves it out even with several. With `-n` as well, the order is `file:line number:content`, and `-c` counts matching lines separately for each file as `file:count`. If `*` picks several files, as in `grep bread *.txt`, names are added the same way; if it picks only one, they are not.",code:`# ~/  ← current directory
# ├── mon.txt
# └── tue.txt
# mon.txt contents:
#   milk
#   bread x2
# tue.txt contents:
#   bread x1
grep bread mon.txt
grep bread mon.txt tue.txt
grep -n bread mon.txt tue.txt
grep -c bread mon.txt tue.txt`,trace:["`grep bread mon.txt` → only one file, so no name → **bread x2**","`grep bread mon.txt tue.txt` → two files, so each line gets its file name → **mon.txt:bread x2**, **tue.txt:bread x1**","`grep -n bread mon.txt tue.txt` → after the name, the line number in that file → **mon.txt:2:bread x2**, **tue.txt:1:bread x1**","`grep -c bread mon.txt tue.txt` → counted separately per file → **mon.txt:1**, **tue.txt:1**"],output:`bread x2
mon.txt:bread x2
tue.txt:bread x1
mon.txt:2:bread x2
tue.txt:1:bread x1
mon.txt:1
tue.txt:1
`,mistake:"Thinking `mon.txt:bread x2` is a line written that way in the file. The part before `:` is the file name grep added, and the line's content starts after it.",in_code:"`grep -n ERROR logs/*.log`, which an AI gives when it says 'look for errors in the logs', searches several files, so results come out as `file:line number:content`. You see right away which log and which line."},{type:`example`,id:`theory-sh-text-ex5`,kind:`choice`,title:`Finding failures in two logs`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# ├── a.log
# └── b.log
# a.log contents:
#   pass
#   fail 3
# b.log contents:
#   fail 1
grep fail a.log b.log`,output:`a.log:fail 3
b.log:fail 1
`,choices:[`a.log
b.log`,`a.log:2:fail 3
b.log:1:fail 1`,`a.log:fail 3
b.log:fail 1`,`fail 3
fail 1`],answer:`a.log:fail 3
b.log:fail 1`,feedback:{"a.log\nb.log":`Did you think grep shows only the names of files containing matching lines?`,"a.log:2:fail 3\nb.log:1:fail 1":`Did you think line numbers are always added along with the file names?`,"fail 3\nfail 1":`Did you think grep shows only the matching lines as they are, even with several files?`},explanation:`Two files were given, so grep adds the file name and : in front of each matching line. Line numbers are added only with -n, so a.log:fail 3 and b.log:fail 1 appear.`,card:`grep-files`},{type:`explain`,id:`head-tail`,title:`Cutting off the first or last lines`,body:"`head -n 3 file` shows the first 3 lines and `tail -n 3 file` the last 3. Join them with a pipe `|` and the second command receives only the lines the first command sent, not the original file. So `tail -n 3 … | head -n 1` means 'the first of the last three lines', which is the third line from the end. In long logs, recent entries pile up at the end, so you often look at the end first with `tail`.",code:`# ~/  ← current directory
# └── steps.txt
# steps.txt contents:
#   1 prepare
#   2 build
#   3 test
#   4 deploy
#   5 clean
head -n 2 steps.txt
tail -n 3 steps.txt | head -n 1
head -n 4 steps.txt | tail -n 1`,trace:["`head -n 2 steps.txt` → the first two lines → **1 prepare**, **2 build**","`tail -n 3 steps.txt | head -n 1` → the first of the last three lines (3, 4, 5) → **3 test**","`head -n 4 steps.txt | tail -n 1` → the last of the first four lines → **4 deploy**"],output:`1 prepare
2 build
3 test
4 deploy
`,mistake:"Thinking `head -n 1` after a pipe shows the first line of the whole file. It picks from the lines the previous command passed, so the result is different.",in_code:"`tail -n 50 server.log`, which an AI gives when it says 'show me the end of the log', is the last 50 lines. To watch a log that keeps growing while something runs, use `tail -f`, and press Ctrl+C to stop."},{type:`example`,id:`theory-sh-text-ex2`,kind:`choice`,title:`Reading part of a ranking`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── rank.txt
# rank.txt contents:
#   1st sky
#   2nd sea
#   3rd field
#   4th forest
#   5th river
tail -n 4 rank.txt | head -n 2`,output:`2nd sea
3rd field
`,choices:[`2nd sea
3rd field`,`4th forest
5th river`,`1st sky
2nd sea`],answer:`2nd sea
3rd field`,feedback:{"4th forest\n5th river":`Did you think head -n 2 keeps the last two of the lines it receives?`,"1st sky\n2nd sea":`Did you think head after the pipe looks at the first two lines of the original file?`},explanation:`tail -n 4 passes on the last four lines (2nd to 5th), and head -n 2 keeps the first two of them. So 2nd sea and 3rd field appear.`,card:`head-tail`},{type:`explain`,id:`sort-uniq`,title:`Sorting and merging identical lines`,body:"`sort` sorts lines in character order, and `uniq` merges a line into one only if it is identical to the line right above it. If identical lines are apart, `uniq` cannot merge them, so put identical lines next to each other with `sort` first. A `|` at the end of a line means the command continues on the next line, so you can split a long pipe across several lines. Put `tee file` at the end of a chained pipe and the final result is shown on the screen and kept in a file too (see the lesson on saving output).",code:`# ~/  ← current directory
# └── votes.txt
# votes.txt contents:
#   kiwi
#   plum
#   kiwi
uniq votes.txt
sort votes.txt |
  uniq`,trace:["`uniq votes.txt` → the two kiwi lines are apart, so they cannot be merged and stay as they are → **kiwi**, **plum**, **kiwi**","`sort votes.txt |` → sorting gives kiwi, kiwi, plum, and the `|` at the end of the line continues onto the next line","`uniq` → merges the two adjacent kiwi lines into one → **kiwi**, **plum**"],output:`kiwi
plum
kiwi
kiwi
plum
`,mistake:"Thinking `uniq` removes duplicates across the whole file. It merges only identical lines right next to each other, so `sort` first.",in_code:"`grep error server.log | sort | uniq -c`, which an AI gives for summarizing error types in a log, groups identical lines and counts how often each appears (`-c` means count)."},{type:`example`,id:`theory-sh-text-ex3`,kind:`choice`,title:`Merging tags`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── tags.txt
# tags.txt contents:
#   red
#   red
#   blue
#   red
uniq tags.txt`,output:`red
blue
red
`,choices:[`red
blue
red`,`blue
red`,`red
red
blue
red`,`red
blue`],answer:`red
blue
red`,feedback:{"blue\nred":`Did you think uniq sorts first and then merges?`,"red\nred\nblue\nred":`Did you think uniq does not merge even identical lines right next to each other?`,"red\nblue":`Did you think uniq keeps only one of each identical line across the whole file?`},explanation:`uniq merges only lines identical to the line right above. The two adjacent red lines become one, but the red after blue is apart, so it stays.`,card:`sort-uniq`},{type:`explain`,id:`cut-sortn`,title:`Cutting out fields and sorting numbers`,body:"`cut -d, -f2 file` splits each line into fields at commas (`,`) and takes out only the second field (-d is the separator, -f the field number). `sort` without options treats numbers as text and compares from the first character, so 100 comes before 9. `sort -n` sorts by numeric size, and adding `-r` reverses it. Get the largest value with `tail -n 1` after `sort -n`.",code:`# ~/  ← current directory
# └── km.csv
# km.csv contents:
#   mon,9
#   tue,12
#   wed,100
cut -d, -f2 km.csv | sort
cut -d, -f2 km.csv | sort -n`,trace:["`cut -d, -f2 km.csv | sort` → sorts the second fields 9, 12 and 100 in character order. The first character 1 comes before 9, and the second character 0 before 2 → **100**, **12**, **9**","`cut -d, -f2 km.csv | sort -n` → by numeric size → **9**, **12**, **100**"],output:`100
12
9
9
12
100
`,mistake:"Thinking `sort` sorts numbers by size. Without options it uses character order, so 9 comes after 100. Add `-n` for number columns.",in_code:"`… | sort -nr | head -n 5`, which an AI gives when it says 'look at them from largest', sorts by numeric size in reverse and shows the five largest values. Splitting it into steps that each save with `> file` and having the next command read that file gives the same result as joining them with pipes."},{type:`example`,id:`theory-sh-text-ex4`,kind:`choice`,title:`Sorting the age column`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── age.csv
# age.csv contents:
#   jin,7
#   ari,30
#   mia,200
cut -d, -f2 age.csv | sort`,output:`200
30
7
`,choices:[`200
30
7`,`ari,30
jin,7
mia,200`,`7
30
200`],answer:`200
30
7`,feedback:{"ari,30\njin,7\nmia,200":`Did you think cut passes the whole line without splitting it into fields?`,"7\n30\n200":`Did you think sort without options sorts numbers by size?`},explanation:`cut takes out the second fields 7, 30 and 200, and sort without options compares from the first character. 2 comes before 3 and 3 before 7, so the order is 200, 30, 7.`,card:`cut-sortn`},{type:`summary`,points:["`grep pattern file` picks matching lines; `-n` adds original line numbers, `-i` ignores case, `-c` counts, and `-v` does the opposite.","`head -n N` shows the first N lines and `tail -n N` the last N, and a command after a pipe receives only the lines the previous command passed.","`uniq` merges only identical lines right next to each other, so write `sort | uniq`. A `|` at the end of a line continues onto the next line.","`cut -d, -f2` takes out the second comma-separated field, and numeric sorting is `sort -n`.","Give `grep` several files and `file:` is added before each matching line (`file:number:` with `-n`); leave it out with `-h`."]}],covers:{"sh-text-01":[`grep-opts`],"sh-text-02":[`head-tail`],"sh-text-03":[`sort-uniq`,`head-tail`],"sh-text-04":[`cut-sortn`,`head-tail`],"sh-text-05":[`grep-opts`,`head-tail`],"sh-text-06":[`cut-sortn`,`head-tail`],"sh-text-07":[`grep-opts`,`head-tail`],"sh-text-08":[`grep-opts`],"sh-text-09":[`sort-uniq`,`cut-sortn`],"sh-text-10":[`head-tail`,`grep-opts`],"sh-text-11":[`grep-opts`,`head-tail`],"sh-text-12":[`cut-sortn`,`grep-opts`,`head-tail`],"sh-text-13":[`grep-files`,`grep-opts`],"sh-text-14":[`grep-files`,`grep-opts`],"sh-text-15":[`grep-opts`,`grep-files`,`cut-sortn`,`head-tail`]}},{id:`theory-sh-errors`,version:3,concept_id:`sh-errors`,title:`Reading error messages`,minutes:14,level:`중급`,steps:[{type:`explain`,id:`not-found`,title:`Who could not find what?`,body:"'command not found' means the shell could not find a program with that name in PATH, and the exit code is 127. Usually the name has a typo or the program is not installed yet, and since the program never ran, the file you wrote after it is not the problem yet. By contrast, 'python3: can't open file …' means Python ran but could not find the file to run (on macOS, the leading `python3:` may appear as Python's long path, like `/Library/…/python3:`), and the file path in the message shows where it looked. A command like `cat` that cannot find a file usually leaves 'No such file or directory' and exit code 1.",code:`# ~/  ← current directory
gerp apple list.txt
echo $?
python3 lsit.py
echo $?`,trace:["`gerp apple list.txt` → a typo for grep, so no such program exists → **bash: gerp: command not found**","`echo $?` → when the program is not found → **127**","`python3 lsit.py` → python3 was found, but lsit.py, the file to run, is not in home → `python3: can't open file '/home/mina/lsit.py': …`","`echo $?` → when Python cannot open the file → **2**"],output:`bash: gerp: command not found
127
python3: can't open file '/home/mina/lsit.py': [Errno 2] No such file or directory
2
`,mistake:"Thinking the file name is wrong when you see command not found. The problem is the command name at the front. The `bash: name:` part of the error line is the name the shell could not find.",in_code:"If a `python` command from an AI gives command not found, that computer may only have the name `python3`. If it still happens after following the install instructions, check whether that folder is in PATH (see the environment variables lesson)."},{type:`example`,id:`theory-sh-errors-ex1`,kind:`choice`,title:`A cat typo and a name typo`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── memo.txt
# memo.txt contents:
#   buy milk
cta memo.txt
echo $?
cat memo
echo $?`,output:`bash: cta: command not found
127
cat: memo: No such file or directory
1
`,choices:[`bash: memo.txt: command not found
127
cat: memo: No such file or directory
1`,`bash: cta: command not found
127
cat: memo: No such file or directory
1`,`bash: cta: command not found
127
cat: memo: No such file or directory
127`,`bash: cta: command not found
1
cat: memo: No such file or directory
1`],answer:`bash: cta: command not found
127
cat: memo: No such file or directory
1`,feedback:{"bash: memo.txt: command not found\n127\ncat: memo: No such file or directory\n1":`Did you think the name the shell could not find is the file name after it?`,"bash: cta: command not found\n127\ncat: memo: No such file or directory\n127":`Did you think a missing file also gives 127, the same as command not found?`,"bash: cta: command not found\n1\ncat: memo: No such file or directory\n1":`Did you think a program that cannot be found also ends with 1, like a missing file?`},explanation:`cta is a typo for cat, so the shell cannot find the program and it is 127. In cat memo, cat ran, but there is no file named memo, so it is No such file or directory and 1.`,card:`not-found`},{type:`explain`,id:`traceback`,title:`Read a Traceback from the last line`,body:'When a Python program stops with an error, it prints a Traceback (a record showing the path to the error) and ends with exit code 1. The `File "…", line 2` line above tells you which file and line it happened on, and the line under it is that code. The very last line tells you what went wrong, in the form `ErrorType: reason`. From Python 3.11, it may also point at the problem with `^` and `~` marks under it.',code:`# ~/  ← current directory
# └── score.py
# score.py contents:
#   scores = [90, 85]
#   print(scores[2])
python3 score.py
echo $?`,trace:["`python3 score.py` → stops trying to take `scores[2]` (the third value) on line 2. There are only two values, so the last line is → **IndexError: list index out of range**","`echo $?` → Python stopped by an error gives → **1**"],output:`Traceback (most recent call last):
  File "/home/mina/score.py", line 2, in <module>
    print(scores[2])
          ~~~~~~^^^
IndexError: list index out of range
1
`,mistake:"Looking for the cause in the first line of the Traceback (`Traceback (most recent call last):`). That line is a heading saying the record starts; the cause is on the very last line.",in_code:"When you ask an AI about an error, paste the whole Traceback, but when reading it yourself, start with the error type on the last line (TypeError, FileNotFoundError and so on). The `line N` just above is where the error happened; if that file is not your code, move upward until you find a line in your own file."},{type:`example`,id:`theory-sh-errors-ex2`,kind:`choice`,title:`Converting a quantity`,prompt:`Choose the last line of the output that appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── qty.py
# qty.py contents:
#   n = int("3k")
#   print(n * 2)
python3 qty.py`,output:`Traceback (most recent call last):
  File "/home/mina/qty.py", line 1, in <module>
    n = int("3k")
        ^^^^^^^^^
ValueError: invalid literal for int() with base 10: '3k'
`,compare:`last-line`,choices:[`ValueError: invalid literal for int() with base 10: '3k'`,`6`,`Traceback (most recent call last):`,`    n = int("3k")`],answer:`ValueError: invalid literal for int() with base 10: '3k'`,feedback:{6:`Did you think int() picks only the digits out of the text and converts them to an integer?`,"Traceback (most recent call last):":`Did you think the heading of the error record appears on the very last line?`,'    n = int("3k")':`Did you think the code line where the error happened appears at the very end?`},explanation:`int("3k") cannot convert 3k to an integer, so it stops. The very last line of the Traceback is the ValueError line, giving the error type and reason.`,card:`traceback`},{type:`explain`,id:`first-error`,title:`With several errors, start from the top`,body:"If you ran several lines and got several errors, look at the top error first. When an earlier step fails, later steps easily fail one after another because of a missing file or the wrong location, so fixing the first error often makes the later ones disappear too. The start of an error line tells you who reported it: `bash:` is the shell, `cat:` is cat, and `python3:` is Python. The shell creates a file to save to with `>`, but it does not create missing folders, so in that case you get an error starting with `bash:`.",code:`# ~/  ← current directory
# ├── make.py
# └── read.py
# make.py contents:
#   open("d.txt", "w").write("7")
# read.py contents:
#   print(open("d.txt").read())
pyton3 make.py
python3 read.py`,trace:["`pyton3 make.py` → a typo for python3 → **bash: pyton3: command not found**. The step that creates d.txt did not run","`python3 read.py` → d.txt, which should have been created, does not exist → last line **FileNotFoundError: [Errno 2] No such file or directory: 'd.txt'**"],output:`bash: pyton3: command not found
Traceback (most recent call last):
  File "/home/mina/read.py", line 1, in <module>
    print(open("d.txt").read())
          ^^^^^^^^^^^^^
FileNotFoundError: [Errno 2] No such file or directory: 'd.txt'
`,mistake:`Trying to fix the FileNotFoundError you see at the end first. That error is a result of the typo on the first line, so fixing the typo makes it go away too.`,in_code:`When you show an AI an error, include the top error too. If you give only the last error, you are likely to get an answer telling you to fix the wrong place.`},{type:`example`,id:`theory-sh-errors-ex3`,kind:`choice`,title:`Saving to a missing folder`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── in.txt
# in.txt contents:
#   5
cat in.txt > out/copy.txt
cat out/copy.txt`,output:`bash: out/copy.txt: No such file or directory
cat: out/copy.txt: No such file or directory
`,choices:[`cat: in.txt: No such file or directory
cat: out/copy.txt: No such file or directory`,`bash: out/copy.txt: No such file or directory
5`,`5`,`bash: out/copy.txt: No such file or directory
cat: out/copy.txt: No such file or directory`],answer:`bash: out/copy.txt: No such file or directory
cat: out/copy.txt: No such file or directory`,feedback:{"cat: in.txt: No such file or directory\ncat: out/copy.txt: No such file or directory":`Did you think the first error is caused by in.txt, the file it was reading?`,"bash: out/copy.txt: No such file or directory\n5":`Did you think copy.txt is created even though the first line failed?`,5:`Did you think > creates the missing out folder and writes the file for you?`},explanation:`There is no out folder, so the shell cannot open > out/copy.txt and gives a bash: error. Because of that, copy.txt does not exist, so cat on the second line fails too, but the cause is the first error.`,card:`first-error`},{type:`explain`,id:`script-err`,title:`Errors inside a script start with the file name`,body:"An error the shell reports inside a script run with `bash file.sh` starts with the script name and line number, like `file.sh: line 2:`, instead of `bash:`, telling you which line is the problem. Errors from programs the script runs, like `cat`, still start with `cat:` inside a script. If the script file itself does not exist, bash cannot open it and gives `bash: file.sh: No such file or directory`, with exit code 127. So just from the start of an error line, you can tell which line of the script it was, or whether the script could not be opened at all.",code:`# ~/  ← current directory
# └── run.sh
# run.sh contents:
#   echo "start"
#   ech "middle"
#   cat no.txt
bash run.sh
bash nope.sh
echo "code $?"`,trace:["`# run.sh contents:` → a three-line script. ech on the 2nd line is a typo for echo","`bash run.sh` → after **start**, ech, which the shell could not find, is reported with the script name and line number → **run.sh: line 2: ech: command not found**, and the error from cat is → **cat: no.txt: No such file or directory**","`bash nope.sh` → the script file does not exist, so bash reports it directly → **bash: nope.sh: No such file or directory**",'`echo "code $?"` → the file was not found → **code 127**'],output:`start
run.sh: line 2: ech: command not found
cat: no.txt: No such file or directory
bash: nope.sh: No such file or directory
code 127
`,mistake:"Reading an error that starts with `run.sh: line 2:` as meaning the run.sh file does not exist. The script ran, and the error happened on its 2nd line.",in_code:"If a script from an AI gives `deploy.sh: line 12: …`, start with line 12 of that file. Errors the shell reports for commands you typed directly in the terminal start with `bash:`, so the start of the line tells you whether the error is inside a script."},{type:`example`,id:`theory-sh-errors-ex5`,kind:`choice`,title:`The first line of a cleanup script`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── tools/
#     └── fix.sh
# tools/fix.sh contents:
#   cd data
#   echo "tidy"
bash tools/fix.sh`,output:`tools/fix.sh: line 1: cd: data: No such file or directory
tidy
`,choices:[`tools/fix.sh: line 1: cd: data: No such file or directory`,`tools/fix.sh: line 1: cd: data: No such file or directory
tidy`,`bash: cd: data: No such file or directory
tidy`,`bash: tools/fix.sh: No such file or directory`],answer:`tools/fix.sh: line 1: cd: data: No such file or directory
tidy`,feedback:{"tools/fix.sh: line 1: cd: data: No such file or directory":`Did you think that when one line in a script fails, the lines after it do not run?`,"bash: cd: data: No such file or directory\ntidy":`Did you think a shell error inside a script also starts with bash:, like a command typed in the terminal?`,"bash: tools/fix.sh: No such file or directory":`Did you think a failing line inside a script gives an error saying the script file was not found?`},explanation:`The script file exists, so it runs, and cd on line 1 cannot find data, giving an error that starts with the script path and line number. Even when one line fails, the next line runs, so tidy appears too.`,card:`script-err`},{type:`explain`,id:`quiet-fail`,title:`Silent failures and hidden errors`,body:"When `grep` finds no matching lines, it prints nothing and ends with exit code 1. With no error message, the failure is hard to notice, and the next command joined with `&&` is silently skipped. `> /dev/null` or `2> /dev/null` only throws away the text that would appear on the screen; the exit code stays the same. So when there is no message, check with `echo $?` whether it succeeded.",code:`# ~/  ← current directory
# └── list.txt
# list.txt contents:
#   bread
#   milk
grep rice list.txt
echo $?
grep bread list.txt > /dev/null
echo $?
cat no.txt 2> /dev/null
echo $?`,trace:["`grep rice list.txt` → no line contains rice, so it prints nothing","`echo $?` → not found → **1**","`grep bread list.txt > /dev/null` → the found line is thrown away and not shown, but the search succeeded","`echo $?` → **0**","`cat no.txt 2> /dev/null` → only the error message is thrown away; the failure remains","`echo $?` → **1**"],output:`1
0
1
`,mistake:"Thinking it succeeded because no error appeared on the screen. Some commands, like `grep`, fail silently, and errors may have been hidden with `/dev/null`.",in_code:'In `grep -q DONE status.txt && echo "finished"` from an AI, `-q` is an option that prints nothing and reports only through the exit code. If it finds a match it is 0, so the echo after it runs.'},{type:`example`,id:`theory-sh-errors-ex4`,kind:`choice`,title:`Looking for a goldfish`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── pets.txt
# pets.txt contents:
#   cat
#   dog
grep goldfish pets.txt && echo "found"
echo "end $?"`,output:`end 1
`,choices:[`end 1`,`grep: goldfish: not found
end 1`,`end 0`,`found
end 0`],answer:`end 1`,feedback:{"grep: goldfish: not found\nend 1":`Did you think grep prints an error message when it finds nothing?`,"end 0":`Did you think the exit code goes back to 0 when the part after && is skipped?`,"found\nend 0":`Did you think grep ends as a success when it finds nothing, since there is no error message?`},explanation:`grep does not find goldfish, so it prints nothing and ends with 1, and && skips echo "found". $? on the next line still holds that 1, so end 1 appears.`,card:`quiet-fail`},{type:`summary`,points:[`command not found means the command name was not found (exit code 127), and No such file or directory means a file or folder is missing.`,"`python3: can't open file` means the .py file to run was not found, so check the path in the message to see where it looked.","Read a Traceback starting with the error type and reason on the last line, and find the location from the `line N` above it.","With several errors, start from the top. The `bash:`, `cat:` or `python3:` at the start of an error line tells you who reported it.","`grep` ends silently with 1 when it finds nothing, and errors hidden with `/dev/null` still leave an exit code.","A shell error inside a script starts with `file.sh: line N:`, and a missing script file gives `bash: file.sh: …` with exit code 127."]}],covers:{"sh-errors-01":[`not-found`],"sh-errors-02":[`traceback`],"sh-errors-03":[`first-error`,`not-found`],"sh-errors-04":[`quiet-fail`,`not-found`],"sh-errors-05":[`quiet-fail`,`not-found`],"sh-errors-06":[`not-found`,`quiet-fail`],"sh-errors-07":[`first-error`,`quiet-fail`],"sh-errors-08":[`traceback`],"sh-errors-09":[`not-found`],"sh-errors-10":[`first-error`,`not-found`],"sh-errors-11":[`traceback`,`first-error`],"sh-errors-12":[`not-found`,`traceback`,`quiet-fail`],"sh-errors-13":[`script-err`,`first-error`],"sh-errors-14":[`traceback`,`quiet-fail`]}},{id:`theory-sh-find`,version:3,concept_id:`sh-find`,title:`Finding files`,minutes:13,level:`중급`,steps:[{type:`explain`,id:`find-name`,title:`find searches folders below too`,body:'`find start -name "pattern"` searches the start location and every folder below it for entries whose names match the pattern. Results come out one per line, not as bare names but as paths from the start location (starting from `.`, they begin with `./`). Wrap the pattern in quotes, as in `"*.md"`, so the shell does not expand it first and it reaches find unchanged. The order find returns is not fixed, so sort it with `| sort` when you want a predictable order.',code:`# ~/notes/  ← current directory
# ├── a.md
# ├── b.txt
# └── old/
#     └── c.md
find . -name "*.md" | sort
find old -name "*.md"`,trace:['`find . -name "*.md" | sort` → searches from the current folder (.) down into old → **./a.md**, **./old/c.md**','`find old -name "*.md"` → it starts in old, so the paths start with old too → **old/c.md**'],output:`./a.md
./old/c.md
old/c.md
`,mistake:"Thinking find looks only at the current folder, like `ls`. It searches all the folders below and shows each match with its path.",in_code:`\`find ~ -name "*.yaml"\`, which an AI gives when it says 'find where the settings file is', searches all of home for .yaml files. A wide range takes a long time, so narrow the start location.`},{type:`example`,id:`theory-sh-find-ex1`,kind:`choice`,title:`Finding JavaScript files`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/web/  ← current directory
# ├── css/
# │   └── main.css
# ├── index.html
# └── js/
#     └── app.js
find . -name "*.js"`,output:`./js/app.js
`,choices:[`./js/app.js`,`js/app.js`,`./app.js`,`app.js`],answer:`./js/app.js`,feedback:{"js/app.js":`Did you think ./ is not added to the results even when the start location is .?`,"./app.js":`Did you think find shows the file as if it were directly under the start location?`,"app.js":`Did you think find shows only names, without paths?`},explanation:`find searches from the start location . down into the js folder and finds app.js. Results are paths from the start location, so it is ./js/app.js.`,card:`find-name`},{type:`explain`,id:`find-type`,title:`Only folders, only files`,body:'`-type d` is a condition that picks only folders (directories) and `-type f` only files; without a condition, find returns both folders and files. find also checks the start location itself, so searching with `-type d` lists the start location on a line too (`.` if you started from `.`). Chain conditions, as in `-type f -name "*.md"`, and it picks only entries that match all of them.',code:`# ~/  ← current directory
# └── notes/
#     ├── a.md
#     └── old/
#         └── c.md
find notes -type d | sort
find notes -type f | sort`,trace:["`find notes -type d | sort` → the start location notes is itself a folder, so it is included → **notes**, **notes/old**","`find notes -type f | sort` → only files → **notes/a.md**, **notes/old/c.md**"],output:`notes
notes/old
notes/a.md
notes/old/c.md
`,mistake:`Thinking the start location never appears in the results. find checks the start location too, and if it matches the conditions, it appears on the first line.`,in_code:'Used together with `-type f`, as in `find . -type f -name "*.pyc" -delete` from an AI, it picks only files and leaves alone any folders whose names match.'},{type:`example`,id:`theory-sh-find-ex2`,kind:`choice`,title:`The folders in the web folder`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── web/
#     ├── css/
#     ├── index.html
#     └── js/
#         └── app.js
find web -type d | sort`,output:`web
web/css
web/js
`,choices:[`web
web/css
web/index.html
web/js
web/js/app.js`,`web/css
web/js`,`web
web/css
web/js`,`css
js`],answer:`web
web/css
web/js`,feedback:{"web\nweb/css\nweb/index.html\nweb/js\nweb/js/app.js":`Did you think files all come out too, even with -type d?`,"web/css\nweb/js":`Did you think the start location web does not appear in the results?`,"css\njs":`Did you think find shows only folder names, without paths?`},explanation:`-type d picks only folders. The start location web is itself a folder, so it appears on the first line, and css and js under it appear with their paths.`,card:`find-type`},{type:`explain`,id:`find-act`,title:`Deleting or passing on what you found`,body:"Add `-delete` after find and it deletes what it found right away, and `-exec command {} +` puts the found paths in the `{}` spot and runs that command. Both also handle files in folders below. By contrast, the `*` in `rm folder/*.tmp` expands only directly inside that folder, so files in deeper folders remain, and `rm -r folder` deletes the whole folder, including files you wanted to keep. Before deleting, run find alone first, without `-delete` or `-exec`, and check the targets with your own eyes.",code:`# ~/cam/  ← current directory
# ├── a.tmp
# ├── pic.jpg
# └── sub/
#     └── b.tmp
find . -name "*.tmp" | sort
find . -name "*.tmp" -exec rm {} +
find . | sort`,trace:['`find . -name "*.tmp" | sort` → check the targets before deleting → **./a.tmp**, **./sub/b.tmp**','`find . -name "*.tmp" -exec rm {} +` → puts the two found paths in the `{}` spot and runs `rm ./a.tmp ./sub/b.tmp`. Adding `-delete` instead gives the same result',"`find . | sort` → everything, no conditions → **.**, **./pic.jpg**, **./sub**. b.tmp inside sub was deleted too"],output:`./a.tmp
./sub/b.tmp
.
./pic.jpg
./sub
`,mistake:"Thinking `rm *.tmp` also deletes in folders below. `*` expands only names directly inside the current folder, so sub/b.tmp remains.",in_code:'`find . -name "__pycache__" -type d -exec rm -r {} +` from an AI deletes cache folders everywhere at once. Before running it, run it without the `-exec` part to check the list first.'},{type:`example`,id:`theory-sh-find-ex3`,kind:`choice`,title:`Deleting build leftovers`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/build/  ← current directory
# ├── a.o
# ├── lib/
# │   └── b.o
# └── main.c
rm *.o
find . -name "*.o"
echo "done"`,output:`./lib/b.o
done
`,choices:[`lib/b.o
done`,`done`,`./lib/b.o
done`,`./a.o
./lib/b.o
done`],answer:`./lib/b.o
done`,feedback:{"lib/b.o\ndone":`Did you think the results of a find started from . do not get ./?`,done:`Did you think *.o expands to .o files in folders below too, so all of them are deleted?`,"./a.o\n./lib/b.o\ndone":`Did you think find also finds files that rm deleted?`},explanation:`The * in rm *.o expands only to a.o directly inside the current folder, so only that is deleted. find, which searches folders below, finds the remaining ./lib/b.o.`,card:`find-act`},{type:`explain`,id:`find-quote`,title:`Wrap find patterns in quotes`,body:'Write it without quotes, as in `find . -name *.md`, and the shell expands `*.md` in the current folder before find runs. If a.md is the only matching file in the current folder, the command becomes `find . -name a.md`, finding only entries named a.md in the folders below too. If nothing in the current folder matches, it happens to work, and if several match, it gives an error, so the mistake is hard to notice. That is why find patterns are always wrapped, as in `"*.md"`.',code:`# ~/notes/  ← current directory
# ├── a.md
# └── old/
#     ├── a.md
#     └── c.md
find . -name *.md | sort
find . -name "*.md" | sort`,trace:["`find . -name *.md | sort` → the shell first replaces `*.md` with a.md in the current folder, giving `find . -name a.md` → **./a.md**, **./old/a.md**. c.md is not found",'`find . -name "*.md" | sort` → the pattern reaches find unchanged → **./a.md**, **./old/a.md**, **./old/c.md**'],output:`./a.md
./old/a.md
./a.md
./old/a.md
./old/c.md
`,mistake:"Thinking find interprets `*` on its own even without quotes. The shell replaces it before find receives it. Print it with `echo *.md` to see what the shell turns it into.",in_code:'A command from an AI with missing quotes, like `find . -name *.log -delete`, may delete only some files or give an error and delete nothing, depending on the state of the current folder. Wrap it as `"*.log"` before running.'},{type:`example`,id:`theory-sh-find-ex4`,kind:`line`,title:`The line that prints y/z.csv`,prompt:`Choose the line below that prints the single line y/z.csv.`,code:`# ~/
# └── box/  ← current directory
#     ├── memo.md
#     ├── x.csv
#     └── y/
#         └── z.csv
find y -name *.csv
find y -name "*.csv"
find . -name "*.csv" | sort`,output:`y/z.csv
./x.csv
./y/z.csv
`,choices:[`7`,`8`,`9`],answer:`8`,check:{type:`prints`,target:`y/z.csv`},feedback:{7:`Did you think *.csv reaches find as a pattern even without quotes?`,9:`Did you think find shows paths of the same shape regardless of the start location?`},explanation:`On line 7, the shell first turns *.csv into x.csv from the current folder, so find looks for x.csv inside y and prints nothing. Line 9 starts from . and prints two lines, ./x.csv and ./y/z.csv; only line 8 prints the single line y/z.csv.`,card:`find-quote`},{type:`explain`,id:`find-hidden`,title:`Hidden names too, and depth with -maxdepth`,body:"The shell's `*` skips hidden names starting with `.`, but find's `-name \"*.md\"` matches the hidden file `.todo.md` too. So when deleting with find, first check whether hidden files are among the targets. find searches folders below all the way down, but give it `-maxdepth 1` and it looks only directly under the start location, not deeper (`-maxdepth 0` looks only at the start location itself). `-maxdepth` applies to the whole search wherever you write it, but GNU find, common on Linux, warns if it comes after a condition like `-name`, so always write it right after the start location.",code:`# ~/note/  ← current directory
# ├── .todo.md
# ├── a.md
# └── old/
#     └── b.md
echo *.md
find . -name "*.md" | sort
find . -maxdepth 1 -type f | sort`,trace:["`echo *.md` → the shell's `*` skips hidden names → **a.md**",'`find . -name "*.md" | sort` → find\'s pattern matches hidden names too and searches inside old → **./.todo.md**, **./a.md**, **./old/b.md**',"`find . -maxdepth 1 -type f | sort` → looks only directly under the start location and picks only files, so b.md inside old is left out → **./.todo.md**, **./a.md**"],output:`a.md
./.todo.md
./a.md
./old/b.md
./.todo.md
./a.md
`,mistake:'Thinking find skips hidden files like the shell\'s `*`. `-name "*.md"` matches `.todo.md` too, so used with `-delete` it deletes hidden files as well.',in_code:'`find . -maxdepth 1 -name "*.log"` from an AI finds only the logs directly inside the current folder. A plain find in a project folder also lists loads of files inside hidden folders like `.git` and `.venv`, so reduce the depth or narrow the start location.'},{type:`example`,id:`theory-sh-find-ex5`,kind:`choice`,title:`Finding game save files`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/game/  ← current directory
# ├── .save.json
# ├── map.json
# └── data/
#     └── items.json
find . -name "*.json" | sort`,output:`./.save.json
./data/items.json
./map.json
`,choices:[`./.save.json
./map.json`,`./.save.json
./data/items.json
./map.json`,`./data/items.json
./map.json`],answer:`./.save.json
./data/items.json
./map.json`,feedback:{"./.save.json\n./map.json":`Did you think find looks only directly under the start location and does not search inside the data folder?`,"./data/items.json\n./map.json":`Did you think find's * also skips hidden names starting with ., like the shell's *?`},explanation:`find's -name pattern matches hidden names too, so ./.save.json appears, and it searches inside data, so it also finds ./data/items.json. sort orders the paths by character, so ./. comes first, then ./d, then ./m.`,card:`find-hidden`},{type:`summary`,points:['`find location -name "pattern"` searches folders below and shows paths from the start location; add `| sort` for a predictable order.',"`-type d` picks only folders and `-type f` only files, and the start location itself is included in the results.","`-delete` and `-exec command {} +` also handle entries in folders below, while the `*` in `rm folder/*` expands only directly inside.",'Write a pattern without quotes and the shell expands it in the current folder first, so always wrap it, as in `"*.txt"`.',"find's `-name` pattern matches hidden names too, and `-maxdepth N` (written right after the start location) limits how deep it searches."]}],covers:{"sh-find-01":[`find-name`],"sh-find-02":[`find-type`],"sh-find-03":[`find-act`,`find-type`],"sh-find-04":[`find-quote`,`find-type`],"sh-find-05":[`find-name`,`find-type`],"sh-find-06":[`find-name`,`find-type`],"sh-find-07":[`find-act`,`find-type`],"sh-find-08":[`find-name`,`find-type`,`find-act`],"sh-find-09":[`find-name`],"sh-find-10":[`find-type`,`find-act`],"sh-find-11":[`find-name`,`find-type`],"sh-find-12":[`find-name`],"sh-find-13":[`find-hidden`,`find-act`],"sh-find-14":[`find-hidden`,`find-type`,`find-quote`,`find-act`],"sh-find-15":[`find-name`,`find-type`,`find-act`,`find-hidden`]}},{id:`theory-sh-subst`,version:2,concept_id:`sh-subst`,title:`Using command output`,minutes:12,level:`심화`,steps:[{type:`explain`,id:`subst`,title:`$( ) turns into the command's output`,body:"When you write `$(command)`, the shell first runs the command inside the parentheses and replaces that spot with what the command printed (command substitution). So `v=$(cat file)` stores the file's contents in the variable v, without the newline at the end of the output. It is replaced inside double quotes too, but inside single quotes `$( )` also stays as literal text.",code:`# ~/  ← current directory
# └── ver.txt
# ver.txt contents:
#   1.4.2
v=$(cat ver.txt)
echo "deploy version $v"
mkdir "v$(cat ver.txt)"
ls
echo 'as is: $(cat ver.txt)'`,trace:["`v=$(cat ver.txt)` → runs the cat inside the parentheses first and stores its output 1.4.2 in v (the trailing newline is dropped)",'`echo "deploy version $v"` → **deploy version 1.4.2**','`mkdir "v$(cat ver.txt)"` → that spot becomes 1.4.2, so it makes a folder named v1.4.2',"`ls` → **v1.4.2  ver.txt**","`echo 'as is: $(cat ver.txt)'` → inside single quotes, so it does not run → **as is: $(cat ver.txt)**"],output:`deploy version 1.4.2
v1.4.2  ver.txt
as is: $(cat ver.txt)
`,mistake:"Writing it without `$( )`, as in `v=cat ver.txt`. The shell sees `v=cat` as a variable put in front of a command and tries to run ver.txt as a command, giving command not found. To store a command's output, wrap it in `$( )`.",in_code:'`cp server.log "server_$(date +%F).log"` from an AI makes a copy with today\'s date (for example 2026-11-11) in the name. The date inside `$( )` prints the date and fills that spot.'},{type:`example`,id:`theory-sh-subst-ex1`,kind:`choice`,title:`Adding a 0 after a number`,prompt:`Choose what appears on the screen when you run the command below.`,code:`# ~/  ← current directory
# └── n.txt
# n.txt contents:
#   12
echo "sum: $(cat n.txt)0"`,output:`sum: 120
`,choices:[`sum: 12
0`,`sum: 120`,`sum: $(cat n.txt)0`,`sum: cat n.txt0`],answer:`sum: 120`,feedback:{"sum: 12\n0":`Did you think $( ) also keeps the newline at the end of the output?`,"sum: $(cat n.txt)0":`Did you think $( ) does not run inside double quotes?`,"sum: cat n.txt0":`Did you think $( ) inserts the command text as is instead of running it?`},explanation:`$(cat n.txt) becomes the file's contents, 12, and the trailing newline is dropped. So the 0 right after it attaches, giving sum: 120.`,card:`subst`},{type:`example`,id:`theory-sh-subst-ex2`,kind:`line`,title:`The line that prints sky`,prompt:`Choose the line below that prints sky.`,code:`# ~/  ← current directory
# └── name.txt
# name.txt contents:
#   sky
echo '$(cat name.txt)'
echo "$(cat name.txt)"
echo "(cat name.txt)"
echo "$cat name.txt"`,output:`$(cat name.txt)
sky
(cat name.txt)
 name.txt
`,choices:[`5`,`6`,`7`,`8`],answer:`6`,check:{type:`prints`,target:`sky`},feedback:{5:`Did you think $( ) inside single quotes also runs?`,7:`Did you think parentheses alone, without $, run the command?`,8:`Did you think writing $cat runs the cat command?`},explanation:`Only on line 6 does $( ) inside double quotes run cat and turn into sky. Line 5 is in single quotes, so it stays literal, and line 7 has no $, so even the parentheses stay literal. $cat on line 8 is a variable that was never created, so it becomes empty and only name.txt remains.`,card:`subst`},{type:`explain`,id:`subshell`,title:`cd and variables inside $( ) do not stay`,body:"Commands inside `$( )` run in a subshell (a separate shell copied from the current one), and only their output comes back out. So even if you `cd` or create a variable inside the parentheses, those changes disappear with the subshell when `$( )` ends. It is the same reason a `cd` inside a script run with `bash file` does not stay in your shell (see the scripts lesson). You can use the values of outer variables inside the parentheses, but values changed inside do not come out.",code:`# ~/  ← current directory
# └── sub/
d=$(cd sub; pwd)
echo "$d"
pwd
n=$(x=5; echo "in: $x")
echo "$n, out: [$x]"`,trace:["`d=$(cd sub; pwd)` → the subshell moves to sub and runs pwd, and only its output is stored in d",'`echo "$d"` → **/home/mina/sub**',"`pwd` → the outer shell never moved → **/home/mina**",'`n=$(x=5; echo "in: $x")` → creates x inside the subshell, and only its output is stored in n','`echo "$n, out: [$x]"` → x vanished with the subshell → **in: 5, out: []**'],output:`/home/mina/sub
/home/mina
in: 5, out: []
`,mistake:"Thinking running `$(cd sub; pwd)` also moves you to sub. Only the subshell's location changes, and what comes back is the output.",in_code:"`root=$(cd .. && pwd)` in an AI-written script only gets the full path of the folder one level up. The cd inside the parentheses is used just to get the path, and the script's location stays the same."},{type:`example`,id:`theory-sh-subst-ex5`,kind:`choice`,title:`Storing the list inside the box`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── box/
#     └── a.txt
list=$(cd box; ls)
echo "[$list]"
ls`,output:`[a.txt]
box
`,choices:[`[a.txt]
box`,`[a.txt]
a.txt`,`[]
box`],answer:`[a.txt]
box`,feedback:{"[a.txt]\na.txt":`Did you think the location moved to with cd inside $( ) also stays in the outer shell?`,"[]\nbox":`Did you think $( ) stores only the output of the first command inside, cd?`},explanation:`The subshell moves to box and runs ls, and its output a.txt is stored in list. The outer shell never moved, so the last ls shows box in home.`,card:`subshell`},{type:`explain`,id:`args-pipe`,title:`Pipes pass content, arguments name targets`,body:"A pipe `|` passes the previous command's output to the next command as input (content), while arguments tell a command what to work on. `cat` opens and shows files it receives as arguments, but text it receives through a pipe it just prints as that text. So to treat a list of names as files, put them into the arguments with `$( )`, as in `cat $(ls *.txt)`, or use `xargs` to turn the received text into arguments. If names have spaces, both of these split the names, so `cat *.txt`, which the shell expands itself, is the safest.",code:`# ~/  ← current directory
# ├── p1.txt
# └── p2.txt
# p1.txt contents:
#   spring
# p2.txt contents:
#   summer
ls p*.txt | cat
ls p*.txt | xargs cat
cat $(ls p*.txt)`,trace:["`ls p*.txt | cat` → cat just prints the name text it got through the pipe → **p1.txt**, **p2.txt**","`ls p*.txt | xargs cat` → xargs adds the names it received as cat's arguments and runs `cat p1.txt p2.txt` → **spring**, **summer**","`cat $(ls p*.txt)` → the `$( )` spot becomes the two names, so it is the same command → **spring**, **summer**"],output:`p1.txt
p2.txt
spring
summer
spring
summer
`,mistake:"Thinking `ls | cat` opens the files in the list. A pipe only passes text (content); it does not tell cat which files to open. `echo *.txt | cat` also prints only the name text.",in_code:'`find . -name "*.log" | xargs rm` from an AI passes the found paths to rm as arguments and deletes them. Names with spaces get split wrongly, so `find … -exec rm {} +` is safer.'},{type:`example`,id:`theory-sh-subst-ex3`,kind:`choice`,title:`Names inside a list file`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# ├── fruit.txt
# └── list.txt
# fruit.txt contents:
#   apple
# list.txt contents:
#   fruit.txt
cat list.txt | cat
cat list.txt | xargs cat`,output:`fruit.txt
apple
`,choices:[`fruit.txt
fruit.txt`,`apple
apple`,`fruit.txt
apple`],answer:`fruit.txt
apple`,feedback:{"fruit.txt\nfruit.txt":`Did you think xargs passes the received text on as content instead of turning it into arguments?`,"apple\napple":`Did you think cat opens a file when the text it gets through a pipe is a file name?`},explanation:`On the first line, the second cat prints the text fruit.txt it got through the pipe as is. On the second line, xargs turns that text into an argument and runs cat fruit.txt, so apple appears.`,card:`args-pipe`},{type:`explain`,id:`subst-err`,title:`$( ) stores only standard output`,body:"`$( )` stores only the command's standard output. An error message a command prints when it fails is standard error, so it does not go into the variable and appears on the screen right there. To store error messages too, add `2>&1` inside the parentheses to merge standard error into standard output (see the lesson on saving output).",code:`# ~/  ← current directory
r=$(cat gone.txt)
echo "stored: [$r]"
r=$(cat gone.txt 2>&1)
echo "stored: [$r]"`,trace:["`r=$(cat gone.txt)` → the error message is standard error, so it is not stored and appears right on the screen → **cat: gone.txt: No such file or directory**",'`echo "stored: [$r]"` → r is empty → **stored: []**',"`r=$(cat gone.txt 2>&1)` → merges the error into the output inside the parentheses and stores it. Nothing appears on the screen",'`echo "stored: [$r]"` → **stored: [cat: gone.txt: No such file or directory]**'],output:`cat: gone.txt: No such file or directory
stored: []
stored: [cat: gone.txt: No such file or directory]
`,mistake:"Thinking the error message will be stored in `$( )` when a command fails. Only standard output is stored, so a failure usually leaves it empty.",in_code:"`out=$(python3 test.py 2>&1)` in an AI-written script stores both the results and the errors in a variable to show them together later."},{type:`example`,id:`theory-sh-subst-ex4`,kind:`choice`,title:`When one file exists and one doesn't`,prompt:`Choose what appears on the screen when you run the commands below in order.`,code:`# ~/  ← current directory
# └── ok.txt
# ok.txt contents:
#   one
x=$(cat ok.txt no.txt)
echo "[$x]"`,output:`cat: no.txt: No such file or directory
[one]
`,choices:[`[one]`,`[one
cat: no.txt: No such file or directory]`,`cat: no.txt: No such file or directory
[]`,`cat: no.txt: No such file or directory
[one]`],answer:`cat: no.txt: No such file or directory
[one]`,feedback:{"[one]":`Did you think an error inside $( ) does not appear on the screen?`,"[one\ncat: no.txt: No such file or directory]":`Did you think $( ) stores the error message too?`,"cat: no.txt: No such file or directory\n[]":`Did you think that if any part of the command fails, the normal output is not stored either?`},explanation:`cat sends one from ok.txt to standard output and the error for no.txt to standard error. $( ) stores only standard output, so x is one, and the error message appears on the screen first, right away.`,card:`subst-err`},{type:`summary`,points:["`$(command)` becomes the command's output with the trailing newline dropped. It is replaced inside double quotes too, but stays literal inside single quotes.","Pipes pass content and arguments pass the targets to work on. To turn a list of names into arguments, use `$( )` or `xargs`, and for names with spaces, let the shell expand them itself, as in `cat *.txt`.","`$( )` stores only standard output. To store errors too, add `2>&1` inside the parentheses.","`cd` and variable assignments inside `$( )` happen in a subshell and do not stay outside; only the output comes back."]}],covers:{"sh-subst-01":[`subst`],"sh-subst-02":[`subst`],"sh-subst-03":[`args-pipe`],"sh-subst-04":[`subst-err`],"sh-subst-05":[`subst`],"sh-subst-06":[`subst`,`args-pipe`],"sh-subst-07":[`subst`,`subst-err`],"sh-subst-08":[`subst`],"sh-subst-09":[`subst`],"sh-subst-10":[`subst`,`args-pipe`],"sh-subst-11":[`args-pipe`],"sh-subst-12":[`args-pipe`,`subst`],"sh-subst-13":[`subshell`,`subst`],"sh-subst-14":[`subshell`,`subst`],"sh-subst-15":[`subst`,`subshell`,`subst-err`]}}]};export{e as default};