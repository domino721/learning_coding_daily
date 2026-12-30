var e={schema_version:1,track_id:`git`,lang:`bash`,lessons:[{id:`theory-git-status`,version:3,concept_id:`git-status`,title:`Repositories and status`,minutes:20,level:`입문`,steps:[{type:`explain`,id:`terminal`,title:`Terminal commands and the starting state`,body:"A terminal is a window where you control the computer by typing text commands, and commands always run in the 'current directory' (the folder you are in right now). The `#` lines at the top of the code are a picture of the starting state and do not run. `~` is your home folder, `└──` lines are files inside a folder, and the lines under `contents:` are the text in that file. `pwd` shows the current directory, `ls` lists files and `cat file` shows a file's contents. `echo \"text\" > file` writes the file fresh with that text, and `>>` adds one line to the end of the file.",code:`# ~/trip/  ← current directory
# └── route.txt
# route.txt contents:
#   Paris
pwd
echo "Lyon" >> route.txt
echo "train 9am" > ticket.txt
ls
cat route.txt`,trace:["`# ~/trip/  ← current directory` and the three lines below → the starting state, which does not run. You start inside the trip folder in your home folder, and route.txt holds one line, Paris","`pwd` → shows the full path of the current directory. In this lesson the home folder `~` is /home/mina → **/home/mina/trip**",'`echo "Lyon" >> route.txt` → `>>`, so it adds the line Lyon to the end of route.txt. Nothing appears on screen','`echo "train 9am" > ticket.txt` → `>`, so it writes ticket.txt fresh with this one line. The file did not exist, so it is created',"`ls` → lists the files in the current folder → **route.txt  ticket.txt**","`cat route.txt` → shows the file's contents as they are → two lines, **Paris** and **Lyon**"],output:`/home/mina/trip
route.txt  ticket.txt
Paris
Lyon
`,mistake:"Mixing up `>` and `>>`. Using `>` on a file that already exists wipes out its original contents and leaves only the one new line.",in_code:'AI often says "add this line to the end of the config file" and gives you `echo "…" >> file`. A single arrow (`>`) overwrites the whole file, so always count the arrows before running it.'},{type:`example`,id:`theory-git-status-ex1`,kind:`choice`,title:`A packing list file`,prompt:`Pick what appears on screen when these commands run in order.`,code:`# ~/camp/  ← current directory
# └── bag.txt
# bag.txt contents:
#   towel
echo "lantern" >> bag.txt
echo "repellent" > bag.txt
cat bag.txt`,choices:[`towel
repellent`,`repellent`,`towel
lantern
repellent`,`lantern
repellent`],answer:`repellent`,feedback:{"towel\nlantern\nrepellent":`Did you think a single arrow (>) also adds a line to the end, like a double arrow (>>)?`,"lantern\nrepellent":`Did you swap the meanings of a single arrow (>) and a double arrow (>>)?`,"towel\nrepellent":`Did you think a single arrow (>) rewrites only the line added just before?`},explanation:"`>>` adds lantern below towel, but the `>` that follows writes the whole of bag.txt fresh as the single line repellent. So cat shows only repellent.",card:`terminal`,output:`repellent
`},{type:`explain`,id:`repo`,title:`Git and repositories`,body:"Git is a program that records how the files in a folder have changed over time. A folder whose history Git keeps is called a repository, and `git init` turns the current folder into one. The history piles up inside a hidden folder, `.git`, created at that moment. Entries whose names start with `.` are hidden, so `ls` does not show them; only `ls -a` (all) does.",code:`# ~/trip/  ← current directory
# └── route.txt
git init
ls
ls -a`,trace:["`git init` → turns the trip folder into a repository and says it created an empty one → **Initialized empty Git repository in /home/mina/trip/.git/**. A Git that has not been configured also prints several `hint:` lines before this, saying it uses master as the default name of the history line; that is not an error","`ls` → leaves out hidden entries → **route.txt**","`ls -a` → shows everything, hidden entries included. `.` means the current folder and `..` the folder one level up, and `.git`, which will hold the history, is new → **.  ..  .git  route.txt**"],output:`Initialized empty Git repository in /home/mina/trip/.git/
route.txt
.  ..  .git  route.txt
`,mistake:"Thinking `.git` is a settings folder you can delete. All the history is inside it, so deleting it erases the repository's entire history and leaves an ordinary folder.",in_code:'`git init` creates only `.git` and leaves other files alone. It does not create `.gitignore`, the list of files to ignore, either, so make one yourself if you need it. When AI says "let\'s recreate the repository from scratch" and tells you to delete `.git`, it means throwing away all the history so far.'},{type:`explain`,id:`stage`,title:`Stage with add, record with commit`,body:'A commit is one record of how the files looked at that moment, saved with a message. Making a commit takes two steps. `git add file` puts a file for the next commit on the stage (the list waiting to be committed), and `git commit -m "message"` records only what is on the stage as a commit. So the order is init → add → commit, and a file you did not add does not go into the commit. `git ls-files` lists the files Git manages (tracks).',code:`# ~/trip/  ← current directory
# ├── budget.txt
# └── route.txt
# route.txt contents:
#   Paris
git init
git add route.txt
git commit -m "Add route"
git ls-files; ls`,trace:["`git init` → turns the trip folder into a repository","`git add route.txt` → puts only route.txt on the stage. Nothing appears on screen",'`git commit -m "Add route"` → makes the first commit from route.txt on the stage → **[main (root-commit) …] Add route**. main is the name of the history line (a Git that has not been configured shows master), root-commit means it is the first commit, and the 7-character code after it (a hash) is the commit\'s name and differs between computers. The two lines below are a summary saying 1 line was added in 1 file and a note that a new file was recorded (create mode)',"`git ls-files; ls` → `;` runs two commands in a row. Git's managed list has only **route.txt**, while the folder has **budget.txt  route.txt**. budget.txt, which was not added, did not go into the commit"],output:`Initialized empty Git repository in /home/mina/trip/.git/
[main (root-commit) f5e0dcb] Add route
 1 file changed, 1 insertion(+)
 create mode 100644 route.txt
route.txt
budget.txt  route.txt
`,mistake:"Committing right away without add. With an empty stage, it says `nothing added to commit` and no commit is made. Adding before `git init` gives the error `fatal: not a git repository`.",in_code:'On a computer you are using for the first time, set the author before committing with `git config --global user.name "Name"` and `git config --global user.email "email"`. Without them, commit stops with the error `Please tell me who you are`.'},{type:`example`,id:`theory-git-status-ex2`,kind:`line`,title:`The not-a-repository error`,prompt:`Pick the line that prints the error 'fatal: not a git repository (or any of the parent directories): .git'.`,code:`# ~/photo/  ← current directory
# └── list.txt
# list.txt contents:
#   beach
git add list.txt
git init
git add list.txt
git commit -m "Photo list"`,choices:[`5`,`6`,`7`,`8`],answer:`5`,check:{type:`prints`,target:`fatal: not a git repository (or any of the parent directories): .git`},feedback:{6:`Did you think git init fails in a folder that already has files?`,7:`Did you think the folder is still not a repository even after git init?`,8:`Did you think add works without a repository and only commit needs one?`},explanation:`Commands like add and commit work only inside a repository. The add on line 5 comes before git init, so it cannot find a repository and prints this error; after line 6 creates the repository, the add and commit run normally.`,card:`stage`,output:`fatal: not a git repository (or any of the parent directories): .git
Initialized empty Git repository in /home/mina/photo/.git/
[main (root-commit) 45312b1] Photo list
 1 file changed, 1 insertion(+)
 create mode 100644 list.txt
`},{type:`explain`,id:`short`,title:`The two columns of status --short`,body:"`git status --short` shows only changed files, one per line, with the status in two columns before the name. The first column is the stage and the second is the working folder (the real folder where you edit files). `M` is a modified file, `A` a newly added file and `??` a new file Git does not track yet (untracked), and unchanged files do not appear. The `Committed above files as` line in the starting state means every file in the picture is committed and already tracked.",code:`# ~/trip/  ← current directory
# ├── budget.txt
# └── route.txt
# Current directory is a git repository.
# Committed above files as "Trip prep"
echo "train ticket" > ticket.txt
git status --short
git add ticket.txt
echo "Lyon" >> route.txt
git status --short
git add route.txt; git status -s`,compare:`exact`,trace:['`echo "train ticket" > ticket.txt` → makes a new file Git has never seen',"`git status --short` → an untracked new file → **?? ticket.txt**. budget.txt and route.txt, unchanged, do not appear","`git add ticket.txt` → puts the new file on the stage",'`echo "Lyon" >> route.txt` → edits route.txt, which is already tracked',"`git status --short` → route.txt is not added yet, so the first column is empty and the second has **M**; ticket.txt has **A** in the first column","`git add route.txt; git status -s` → route.txt's M moves to the first column. `-s` is short for `--short`"],output:`?? ticket.txt
 M route.txt
A  ticket.txt
M  route.txt
A  ticket.txt
`,mistake:`Seeing an M and assuming it goes into the commit. If the first column is empty and only the second has M, it is not added yet, and committing now leaves that change out.`,in_code:"After AI edits your files, first check what changed with `git status --short`. Files shown as ?? are new files AI created, and they do not go into the commit unless you add them."},{type:`example`,id:`theory-git-status-ex3`,kind:`choice`,title:`Staging only the edited file`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/camp/  ← current directory
# ├── food.txt
# └── tent.txt
# Current directory is a git repository.
# Committed above files as "Camping prep"
echo "stove" > gear.txt
echo "noodles" >> food.txt
git add food.txt
git status --short`,compare:`exact`,choices:[`M  food.txt
A  gear.txt`,`A  food.txt
?? gear.txt`,`MM food.txt
?? gear.txt`,`M  food.txt
?? gear.txt`],answer:`M  food.txt
?? gear.txt`,feedback:{"M  food.txt\nA  gear.txt":`Did you think adding one file also marks a new file you did not add as A?`,"A  food.txt\n?? gear.txt":`Did you think an already tracked file gets marked A like a new file when you add it?`,"MM food.txt\n?? gear.txt":`Did you think an added file gets M in both columns, the stage and the working folder?`},explanation:`food.txt was edited and then added, so it gets M in the first column. gear.txt is a new file that was not added, so it stays ??, and tent.txt, unchanged, does not appear.`,card:`short`,output:`M  food.txt
?? gear.txt
`},{type:`example`,id:`theory-git-status-ex4`,kind:`choice`,title:`The managed list after a commit`,prompt:`Pick the output of the last line when these commands run in order.`,code:`# ~/photo/  ← current directory
# ├── list.txt
# └── memo.txt
# Current directory is a git repository.
# Committed above files as "Photo list"
echo "retouch" > edit.txt
echo "sea" >> list.txt
git add edit.txt
git commit -m "Add edit note"
git status --short; git ls-files`,capture:`last`,compare:`exact`,choices:[` M list.txt
?? edit.txt
list.txt
memo.txt`,` M list.txt
edit.txt
list.txt
memo.txt`,`edit.txt
list.txt
memo.txt`,` M list.txt
list.txt
memo.txt`],answer:` M list.txt
edit.txt
list.txt
memo.txt`,feedback:{"edit.txt\nlist.txt\nmemo.txt":`Did you think commit also records changes you did not add?`," M list.txt\nlist.txt\nmemo.txt":`Did you think a newly created file does not join the managed list even after it is committed?`," M list.txt\n?? edit.txt\nlist.txt\nmemo.txt":`Did you think a new file still shows as ?? after it is committed?`},explanation:`Only edit.txt, which was added, goes into the commit, so edit.txt joins the managed list. The change to list.txt was not added, so it is left out of the commit and still shows M.`,card:`stage`,output:` M list.txt
edit.txt
list.txt
memo.txt
`},{type:`explain`,id:`snapshot`,title:`add captures the contents at that moment`,body:"`git add` does not just note a file name; it copies the file's contents at the moment it runs onto the stage. If you edit the file again afterwards, the stage has the old contents and the working folder the new ones, so both columns get a letter. For a file that was already tracked it is `MM`, and for a new file added for the first time it is `AM`. The `.` in `git add .` is the current folder, so it stages the edited and new files in it all at once. To commit the later edits too, add again.",code:`# ~/trip/  ← current directory
# └── route.txt
# Current directory is a git repository.
# Committed above files as "Trip prep"
echo "Lyon" >> route.txt
echo "train ticket" > ticket.txt
git add .
echo "Nice" >> route.txt
echo "round trip" >> ticket.txt
git status --short`,compare:`exact`,trace:['`echo "Lyon" >> route.txt` → edits a committed file','`echo "train ticket" > ticket.txt` → makes a new file',"`git add .` → stages every change in the current folder. The contents at this moment (route.txt up to Lyon, ticket.txt with its one train ticket line) are copied to the stage",'`echo "Nice" >> route.txt` → adds Nice only to route.txt in the working folder','`echo "round trip" >> ticket.txt` → adds round trip only to ticket.txt in the working folder',"`git status --short` → both columns are filled → **MM route.txt**, and the new file → **AM ticket.txt**"],output:`MM route.txt
AM ticket.txt
`,mistake:`Thinking an added file keeps up with later edits. Committing now leaves out Nice and round trip and records only the contents from the moment of add.`,in_code:"If you edited a file again right before handing the commit to AI, check in `git status --short` whether both columns are filled. With MM or AM, you need to `git add` again for the last edits to go in."},{type:`example`,id:`theory-git-status-ex5`,kind:`line`,title:`The line that shows AM`,prompt:`Pick the line that prints AM gear.txt.`,code:`# ~/camp/  ← current directory
# └── food.txt
# Current directory is a git repository.
# Committed above files as "Camping prep"
echo "stove" > gear.txt
git status --short
git add gear.txt
git status --short
echo "gas" >> gear.txt
git status --short`,choices:[`6`,`8`,`10`],answer:`10`,check:{type:`prints`,target:`AM gear.txt`},feedback:{6:`Did you think a newly created file gets both A and M from the start?`,8:`Did you think both columns, the stage and the working folder, get a mark as soon as you add?`},explanation:`Line 6 comes before add, so it shows ?? gear.txt, and at line 8 the stage holds only the contents from the moment of add, so only the first column gets A. Line 9 edits the file again after add, making the working folder differ from the stage, so line 10 shows AM gear.txt.`,card:`snapshot`,output:`?? gear.txt
A  gear.txt
AM gear.txt
`},{type:`explain`,id:`add-scope`,title:`Choosing what add stages`,body:"Only the names written after `git add` go on the stage. The `*` in `*.txt` means 'any characters', so before Git even runs, the shell (the program that reads your commands) replaces it with the files whose names end in .txt. `git add -A`, like `git add .`, stages new files too, but for the whole repository. A file staged by mistake can be taken off the stage alone with `git restore --staged file`, and the edits stay. `A && B` runs B only if A succeeded.",code:`# ~/trip/  ← current directory
# └── route.txt
# Current directory is a git repository.
# Committed above files as "Trip prep"
echo "Lyon" >> route.txt
echo "inn" > hotel.txt
echo "temp" > draft.tmp
git add *.txt && git status --short
git restore --staged hotel.txt
git status --short`,compare:`exact`,trace:['`echo "Lyon" >> route.txt` → edits a tracked file','`echo "inn" > hotel.txt` → makes a new file, hotel.txt','`echo "temp" > draft.tmp` → makes a new file whose name ends in .tmp',"`git add *.txt && git status --short` → the shell turns `*.txt` into hotel.txt route.txt, so only those two are staged, and since add succeeded, status runs next → **A  hotel.txt**, **M  route.txt**, **?? draft.tmp**","`git restore --staged hotel.txt` → takes only hotel.txt off the stage. The file and its contents stay as they are","`git status --short` → the unstaged new file is back to **?? hotel.txt**, and route.txt stays on the stage"],output:`A  hotel.txt
M  route.txt
?? draft.tmp
M  route.txt
?? draft.tmp
?? hotel.txt
`,mistake:"Thinking `git add .` or `-A` stages only edited files. New files are all staged too, so files that should never be committed, like logs or notes, can slip in.",in_code:"AI often tells you to stage everything at once with `git add .` or `git add -A`. If `git status --short` then shows a file in the first column that should not be staged, take just that file off with `git restore --staged file`."},{type:`example`,id:`theory-git-status-ex6`,kind:`choice`,title:`Only the files matching the name`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/camp/  ← current directory
# └── food.txt
# Current directory is a git repository.
# Committed above files as "Camping prep"
echo "noodles" >> food.txt
echo "stove" > gear.txt
echo "map" > map.md
git add *.txt
git status --short`,compare:`exact`,choices:[`M  food.txt
?? gear.txt
?? map.md`,`?? map.md`,`M  food.txt
A  gear.txt
A  map.md`,`M  food.txt
A  gear.txt
?? map.md`],answer:`M  food.txt
A  gear.txt
?? map.md`,feedback:{"M  food.txt\n?? gear.txt\n?? map.md":`Did you think *.txt matches only files that are already tracked?`,"?? map.md":`Did you think staged files disappear from status?`,"M  food.txt\nA  gear.txt\nA  map.md":`Did you think the * in *.txt matches any name, extension included?`},explanation:`The shell replaces *.txt with food.txt gear.txt, so only those two files are staged. map.md, whose name ends in .md, does not match and stays ??.`,card:`add-scope`,output:`M  food.txt
A  gear.txt
?? map.md
`},{type:`explain`,id:`add-missing`,title:`add with a name that does not exist`,body:"When you write several names after `git add`, Git checks all of them before staging anything. If even one name is neither in the working folder nor tracked by Git, it stops with the error `fatal: pathspec 'name' did not match any files` (no file matches that name), and it stages none of the other, correctly written names either (anything added earlier stays). It is the same whether the missing name comes first or last. Fix or remove the wrong name and run add again to stage them.",code:`# ~/trip/  ← current directory
# └── route.txt
# Current directory is a git repository.
# Committed above files as "Trip prep"
echo "Lyon" >> route.txt
echo "inn" > hotel.txt
git add route.txt hotel.txt map.txt
git status --short`,capture:`last`,compare:`exact`,trace:['`echo "Lyon" >> route.txt` → edits a tracked file','`echo "inn" > hotel.txt` → makes a new file, hotel.txt',"`git add route.txt hotel.txt map.txt` → there is no file called map.txt, so it stops with the error **fatal: pathspec 'map.txt' did not match any files**. It does not stage the two correctly written names before it either (the result shows only the last line's output)","`git status --short` → nothing was staged → route.txt still has **M** in the second column and hotel.txt is still **??**"],output:` M route.txt
?? hotel.txt
`,mistake:"Thinking only the name with the error was skipped and the rest were staged. If even one is wrong, nothing is staged, so after an error check with `git status --short` that the first column is empty and add again.",in_code:"If the `git add file1 file2` AI gave you contains a typo or a file not created yet, you get this error. Running commit right after makes no commit because nothing was staged, so fix the add error first."},{type:`example`,id:`theory-git-status-ex7`,kind:`choice`,title:`A missing name in the middle`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/camp/  ← current directory
# └── food.txt
# Current directory is a git repository.
# Committed above files as "Camping prep"
echo "stove" > gear.txt
echo "snacks" > snack.txt
git add gear.txt tent.txt snack.txt
git status --short`,capture:`last`,compare:`exact`,choices:[`A  gear.txt
A  snack.txt`,`A  gear.txt
?? snack.txt`,`A  gear.txt
A  snack.txt
A  tent.txt`,`?? gear.txt
?? snack.txt`],answer:`?? gear.txt
?? snack.txt`,feedback:{"A  gear.txt\nA  snack.txt":`Did you think it skips only the missing name and stages the other files?`,"A  gear.txt\n?? snack.txt":`Did you think it stages from the front and stops where it meets the missing name?`,"A  gear.txt\nA  snack.txt\nA  tent.txt":`Did you think Git creates an empty file with the missing name and stages it?`},explanation:`tent.txt does not exist, so add stops with an error and does not stage gear.txt and snack.txt either, even though their names are right. So the two new files stay ?? as they were before add.`,card:`add-missing`,output:`?? gear.txt
?? snack.txt
`},{type:`summary`,points:["Commands run in the current directory. `ls` lists files, `ls -a` includes hidden ones, `cat` shows contents, `>` writes fresh and `>>` adds to the end.","`git init` turns the current folder into a repository and creates the hidden folder `.git` to hold the history.","A commit is made in the order init → `git add` → `git commit -m`, and only what is on the stage is recorded. `git ls-files` lists the files Git manages.","In `git status --short` the first column is the stage and the second the working folder. `??` is an untracked new file, `A` a newly staged file and `M` an edited file.","add captures the contents at that moment, so editing again afterwards gives `MM` or `AM`.","`git add .` and `-A` stage new files too, and the shell expands `*.txt` into file names. Take a file staged by mistake off with `git restore --staged`.","If `git add` gets even one name that does not exist, it stops with an error and stages none of the other files."]}],covers:{"git-status-01":[`repo`,`stage`],"git-status-02":[`terminal`,`short`],"git-status-03":[`stage`,`snapshot`,`add-scope`],"git-status-04":[`terminal`,`stage`,`short`],"git-status-05":[`repo`],"git-status-06":[`short`,`snapshot`],"git-status-07":[`short`,`snapshot`,`add-scope`],"git-status-08":[`short`,`snapshot`],"git-status-09":[`snapshot`,`add-scope`],"git-status-10":[`stage`,`short`,`snapshot`,`add-scope`],"git-status-11":[`repo`,`snapshot`,`short`],"git-status-12":[`terminal`,`repo`,`stage`],"git-status-13":[`stage`,`short`,`add-missing`],"git-status-14":[`stage`,`snapshot`],"git-status-15":[`add-missing`,`add-scope`,`snapshot`],"git-status-16":[`add-scope`,`snapshot`,`short`],"git-status-17":[`snapshot`,`short`],"git-status-18":[`snapshot`,`add-scope`]}},{id:`theory-git-commit`,version:3,concept_id:`git-commit`,title:`Commits and history`,minutes:19,level:`입문`,steps:[{type:`explain`,id:`log`,title:`git log starts from the newest commit`,body:"`git log` shows the commit history backwards, starting from the most recent. On its own it shows each commit's unique code (hash), author (Author), date (Date) and message over several lines. `--oneline` shows a short hash and the message on one line each, and `--format=%s` shows only the message. Adding a number like `-1` or `-2` shows only that many recent commits. A hash is built from the contents, author and time, so it differs between computers.",code:`# ~/recipe/  ← current directory
# └── soup.txt
# Current directory is a git repository.
# Committed above files as "Soup recipe"
echo "a pinch of salt" >> soup.txt
git add soup.txt
git commit -m "Season soup"
git log -1
git log --oneline
git log --format=%s`,trace:['`echo "a pinch of salt" >> soup.txt` → edits soup.txt',"`git add soup.txt` → puts the edit on the stage",'`git commit -m "Season soup"` → makes the second commit. The 7-character hash in the output differs between computers',"`git log -1` → the latest commit in detail → the long hash after `commit`, the author **Author: mina**, the date and the indented message **Season soup**","`git log --oneline` → one line per commit with a short hash and the message. At the top is the commit just made, **Season soup**, and at the bottom the first commit, **Soup recipe**. In a real terminal the top line also has a `(HEAD -> main)` mark after the hash, showing where you are","`git log --format=%s` → only the messages (subjects), newest first → **Season soup**, **Soup recipe**"],output:`[main 6eed33c] Season soup
 1 file changed, 1 insertion(+)
commit 6eed33cc0ae8982f057a29964b5bdbb45ee5f701
Author: mina <mina@example.com>
Date:   Thu Oct 29 09:00:00 2026 +0900

    Season soup
6eed33c Season soup
28a9738 Soup recipe
Season soup
Soup recipe
`,mistake:`Reading the top line as the oldest commit. log is newest first, so the top is the commit just made and the bottom is the first commit.`,in_code:'When AI says "the previous commit" or "the last commit", it means the top line of `git log --oneline`. When pointing to a commit by hash, the first 7 characters are enough, but always read that code from your own computer\'s output.'},{type:`example`,id:`theory-git-commit-ex1`,kind:`choice`,title:`The two latest commits`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/recipe/  ← current directory
# └── soup.txt
# Current directory is a git repository.
# Committed above files as "Soup recipe"
echo "tofu" >> soup.txt
git add soup.txt
git commit -m "Add tofu"
echo "mushroom" >> soup.txt
git add soup.txt
git commit -m "Add mushrooms"
git log --format=%s -2`,capture:`last`,choices:[`Add mushrooms
Add tofu`,`Add tofu
Add mushrooms`,`Soup recipe`,`Add mushrooms
Add tofu
Soup recipe`],answer:`Add mushrooms
Add tofu`,feedback:{"Add tofu\nAdd mushrooms":`Did you think log shows commits starting from the oldest?`,"Soup recipe":`Did you think -2 skips the two latest commits and shows the rest?`,"Add mushrooms\nAdd tofu\nSoup recipe":`Did you think the whole history appears even with -2?`},explanation:`The commits piled up in the order Soup recipe, Add tofu, Add mushrooms. log is newest first and -2 shows only the latest two, so you get Add mushrooms, Add tofu.`,card:`log`,output:`Add mushrooms
Add tofu
`},{type:`explain`,id:`head-file`,title:`HEAD and commit:file`,body:"HEAD is the name pointing to the latest commit of the current branch (a line of history like the main you saw in lesson 1). `git show HEAD:file` shows the file's contents exactly as recorded in that commit and leaves the working folder alone. A commit records the whole file as it was at that moment, not just the changed lines. As lesson 1 showed, add captures the contents at that moment, so lines edited after add or after the commit do not appear in this command.",code:`# ~/recipe/  ← current directory
# └── soup.txt
# soup.txt contents:
#   3 cups water
# Current directory is a git repository.
# Committed above files as "Soup recipe"
echo "a pinch of salt" >> soup.txt
git add soup.txt
git commit -m "Season soup"
echo "some pepper" >> soup.txt
git show HEAD:soup.txt
cat soup.txt`,trace:['`echo "a pinch of salt" >> soup.txt` → adds a line to soup.txt',"`git add soup.txt` → copies the current contents, the two lines 3 cups water and a pinch of salt, to the stage",'`git commit -m "Season soup"` → commits what is on the stage (the hash differs between computers). HEAD is now this commit','`echo "some pepper" >> soup.txt` → adds a line only to the file in the working folder',"`git show HEAD:soup.txt` → the whole soup.txt as recorded in HEAD → **3 cups water**, **a pinch of salt**","`cat soup.txt` → the current file in the working folder → three lines, through some pepper"],output:`[main 90d4d3b] Season soup
 1 file changed, 1 insertion(+)
3 cups water
a pinch of salt
3 cups water
a pinch of salt
some pepper
`,mistake:"Thinking a commit holds only the lines added at that time. `git show HEAD:soup.txt` shows the whole file, including 3 cups water, which was there from the start.",in_code:"When it looks like AI broke a file, you can first check the last commit's contents with `git show HEAD:file`. It only shows things on screen and does not change the file, so it is safe."},{type:`example`,id:`theory-git-commit-ex2`,kind:`choice`,title:`A file changed after the commit`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/recipe/  ← current directory
# └── tea.txt
# tea.txt contents:
#   1 green tea bag
# Current directory is a git repository.
# Committed above files as "Tea recipe"
echo "1 spoon honey" >> tea.txt
git add tea.txt
git commit -m "Add honey"
echo "1 lemon slice" > tea.txt
git show HEAD:tea.txt`,capture:`last`,choices:[`1 spoon honey`,`1 green tea bag`,`1 green tea bag
1 spoon honey`,`1 lemon slice`],answer:`1 green tea bag
1 spoon honey`,feedback:{"1 lemon slice":`Did you think HEAD:file shows the current file in the working folder?`,"1 spoon honey":`Did you think a commit records only the lines added at that time?`,"1 green tea bag":`Did you think HEAD points to the very first commit?`},explanation:`HEAD is the last commit, Add honey, and that commit recorded two lines: 1 green tea bag and 1 spoon honey. The 1 lemon slice written afterwards with > exists only in the working folder.`,card:`head-file`,output:`1 green tea bag
1 spoon honey
`},{type:`explain`,id:`commit-a`,title:`commit -a covers only tracked files`,body:'`git commit -a` automatically adds the edits to files already tracked and then commits. `-am "message"` is `-a` and `-m` written together. A new file that has never been added is not touched by `-a`, so it stays ?? after the commit. `git show --name-only --format= HEAD` shows only the names of the files the last commit changed (leaving `--format=` empty drops the commit info lines).',code:`# ~/recipe/  ← current directory
# └── soup.txt
# Current directory is a git repository.
# Committed above files as "Soup recipe"
echo "a pinch of salt" >> soup.txt
echo "1 bowl rice" > rice.txt
git commit -am "Add salt"
git show --name-only --format= HEAD
git status --short`,trace:['`echo "a pinch of salt" >> soup.txt` → edits a tracked file','`echo "1 bowl rice" > rice.txt` → makes a new file','`git commit -am "Add salt"` → automatically adds only the edit to tracked soup.txt and commits → **1 file changed** (the hash differs between computers)',"`git show --name-only --format= HEAD` → the files the last commit changed → only **soup.txt**","`git status --short` → rice.txt was left out of the commit → **?? rice.txt**"],output:`[main 1f6a711] Add salt
 1 file changed, 1 insertion(+)
soup.txt
?? rice.txt
`,mistake:"Thinking `-a` stages new files too. `-a` handles only files Git already knows, so a new file must first be staged with `git add`.",in_code:'Even when AI says "commit everything at once with `git commit -am`", any file AI newly created must be added first with `git add`. After the commit, look for leftover ?? in `git status --short` to find files that were left out.'},{type:`example`,id:`theory-git-commit-ex3`,kind:`choice`,title:`Files in the last commit`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/recipe/  ← current directory
# ├── soup.txt
# └── tea.txt
# Current directory is a git repository.
# Committed above files as "Recipe collection"
echo "ice" >> tea.txt
echo "1 spoon vinegar" > salad.txt
git commit -am "Iced tea"
git show --name-only --format= HEAD`,capture:`last`,choices:[`salad.txt
tea.txt`,`soup.txt
tea.txt`,`salad.txt`,`tea.txt`],answer:`tea.txt`,feedback:{"salad.txt\ntea.txt":`Did you think -a automatically adds newly created files too?`,"soup.txt\ntea.txt":`Did you think the commit lists every file name, even unchanged ones?`,"salad.txt":`Did you think -a picks out only new files to commit?`},explanation:`-a automatically adds only the edit to tea.txt, which is already tracked. The newly created salad.txt was never added, so it is not in the commit, and soup.txt, unchanged, does not appear either.`,card:`commit-a`,output:`tea.txt
`},{type:`explain`,id:`log-path`,title:`Seeing only the commits that changed one file`,body:"Give `git log` a file path and it shows only the commits that changed that file, newest first. The commit that first recorded the file counts as one that changed it. The `--` before the path marks 'file paths from here on'; for a file that exists now you can leave it out with the same result, but it is required for a deleted file or a file with the same name as a branch. A number like `-2` only sets how many recent commits to show, regardless of files.",code:`# ~/recipe/  ← current directory
# ├── rice.txt
# └── soup.txt
# Current directory is a git repository.
# Committed above files as "Recipe collection"
echo "2 cups water" >> rice.txt
git commit -am "Rice water"
echo "salt" >> soup.txt
git commit -am "Season soup"
git log --format=%s -- rice.txt
git log --format=%s -2`,trace:['`echo "2 cups water" >> rice.txt` → edits rice.txt','`git commit -am "Rice water"` → a commit that changed rice.txt, **Rice water** (the hash differs between computers)','`echo "salt" >> soup.txt` → this time edits soup.txt','`git commit -am "Season soup"` → a commit that changed only soup.txt, **Season soup**',"`git log --format=%s -- rice.txt` → only the commits that changed rice.txt → **Rice water** and **Recipe collection**, which first recorded the file","`git log --format=%s -2` → the latest two regardless of files → **Season soup**, **Rice water**"],output:`[main 50d017b] Rice water
 1 file changed, 1 insertion(+)
[main a740784] Season soup
 1 file changed, 1 insertion(+)
Rice water
Recipe collection
Season soup
Rice water
`,mistake:"Thinking `-2` picks the file's two latest commits. The number only sets the count; to pick by file, give a path.",in_code:"To see when and how a file AI edited has changed, `git log --oneline -- path/to/file` is the first step. Combining both, `git log -3 -- file` gives the three latest commits that changed that file."},{type:`example`,id:`theory-git-commit-ex4`,kind:`choice`,title:`History of the tea file`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/recipe/  ← current directory
# ├── soup.txt
# └── tea.txt
# Current directory is a git repository.
# Committed above files as "Recipe collection"
echo "ice" >> tea.txt
git commit -am "Iced tea"
echo "tofu" >> soup.txt
git commit -am "Add tofu"
git log --format=%s -- tea.txt`,capture:`last`,choices:[`Iced tea
Recipe collection`,`Iced tea`,`Add tofu
Iced tea
Recipe collection`,`Recipe collection
Iced tea`],answer:`Iced tea
Recipe collection`,feedback:{"Iced tea":`Did you think the commit that first recorded the file is not counted as one that changed it?`,"Add tofu\nIced tea\nRecipe collection":`Did you think every commit appears even when you give a path?`,"Recipe collection\nIced tea":`Did you think giving a path shows commits starting from the oldest?`},explanation:`tea.txt changed in Recipe collection, which first recorded it, and in Iced tea, which added ice. Add tofu changed only soup.txt, so it is left out, and the order is newest first.`,card:`log-path`,output:`Iced tea
Recipe collection
`},{type:`explain`,id:`amend`,title:`Rewriting the last commit`,body:'Each time you run `git commit`, one more new commit piles up. To fold a forgotten file into the commit you just made, add that file and then use `git commit --amend --no-edit`. `--amend` replaces the last commit with a new one that also includes what is on the stage, and `--no-edit` keeps the message. To change the message, give `-m "new message"` instead of `--no-edit`.',code:`# ~/recipe/  ← current directory
# └── soup.txt
# Current directory is a git repository.
# Committed above files as "Soup recipe"
echo "salt" >> soup.txt
git commit -am "Season soup"
echo "seaweed" > side.txt
git add side.txt
git commit --amend --no-edit
git log --format=%s`,trace:['`echo "salt" >> soup.txt` → edits soup.txt','`git commit -am "Season soup"` → makes the commit **Season soup**','`echo "seaweed" > side.txt` → makes the forgotten new file',"`git add side.txt` → puts the new file on the stage","`git commit --amend --no-edit` → rewrites the last commit. The hash changes, and with **2 files changed**, both files are in one commit. The `Date:` line means it keeps the time of the original commit","`git log --format=%s` → the number of commits stays the same → **Season soup**, **Soup recipe**"],output:`[main 4c062ba] Season soup
 1 file changed, 1 insertion(+)
[main 9b6bc87] Season soup
 Date: Thu Oct 29 09:00:00 2026 +0900
 2 files changed, 2 insertions(+)
 create mode 100644 side.txt
Season soup
Soup recipe
`,mistake:"Running `git commit -m` again to fold in a forgotten file. One more commit with the same message piles up, and that last commit holds only the new file.",in_code:'`--amend` replaces the last commit with a new one, so do not use it on commits already shared with others (pushed to a server). When AI says "use `git commit --amend -m` to fix the commit message", first check that the commit has not been pushed yet.'},{type:`example`,id:`theory-git-commit-ex5`,kind:`choice`,title:`Changing only the message`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/recipe/  ← current directory
# └── soup.txt
# Current directory is a git repository.
# Committed above files as "Soup recipe"
echo "tofu" >> soup.txt
git commit -am "Add tofu"
git commit --amend -m "Half block tofu"
git log --format=%s`,capture:`last`,choices:[`Half block tofu
Add tofu
Soup recipe`,`Add tofu
Soup recipe`,`Half block tofu`,`Half block tofu
Soup recipe`],answer:`Half block tofu
Soup recipe`,feedback:{"Half block tofu\nAdd tofu\nSoup recipe":`Did you think --amend piles one more new commit on top of the last one?`,"Add tofu\nSoup recipe":`Did you think the message stays the same even when you give --amend a -m?`,"Half block tofu":`Did you think --amend merges all the earlier history into one?`},explanation:`--amend rewrites the last commit, Add tofu, as a new commit with the message Half block tofu. The number of commits stays the same, so there is just one on top of Soup recipe.`,card:`amend`,output:`Half block tofu
Soup recipe
`},{type:`explain`,id:`split`,title:`Splitting edits made at once into separate commits`,body:"`git commit` makes one commit out of everything on the stage at that moment. So even if you edited several files at once, alternating add and commit lets you commit each file separately. Add both first and they go into the first commit together, and the following commit has nothing to hold, so it is not made. log is newest first, so the commit made later comes on top.",code:`# ~/recipe/  ← current directory
# ├── rice.txt
# └── soup.txt
# Current directory is a git repository.
# Committed above files as "Recipe collection"
echo "salt" >> soup.txt
echo "2 cups water" >> rice.txt
git add soup.txt
git commit -m "Season soup"
git add rice.txt
git commit -m "Rice water"`,trace:['`echo "salt" >> soup.txt` → edits the first file','`echo "2 cups water" >> rice.txt` → edits the second file too',"`git add soup.txt` → puts only soup.txt on the stage",'`git commit -m "Season soup"` → commits only soup.txt, which was on the stage → **1 file changed**',"`git add rice.txt` → this time stages rice.txt",'`git commit -m "Rice water"` → a second commit holding only rice.txt → **1 file changed**. In log this commit is at the top'],output:`[main a10a23f] Season soup
 1 file changed, 1 insertion(+)
[main 8f3056d] Rice water
 1 file changed, 1 insertion(+)
`,mistake:"Adding both files first and then committing twice. Both files go into the first commit together, and the second commit is not made, saying `nothing to commit`.",in_code:"If AI edited several files at once, splitting the commits like this makes it easy to undo just one change later. After splitting, check with `git log --format=%s` that the commits piled up in the order you wanted."},{type:`example`,id:`theory-git-commit-ex6`,kind:`choice`,title:`After staging two files together`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/recipe/  ← current directory
# ├── soup.txt
# └── tea.txt
# Current directory is a git repository.
# Committed above files as "Recipe collection"
echo "tofu" >> soup.txt
echo "ice" >> tea.txt
git add soup.txt tea.txt
git commit -m "Add tofu"
git commit -m "Iced tea"
git log --format=%s`,capture:`last`,choices:[`Iced tea
Recipe collection`,`Add tofu
Recipe collection`,`Iced tea
Add tofu
Recipe collection`],answer:`Add tofu
Recipe collection`,feedback:{"Iced tea\nAdd tofu\nRecipe collection":`Did you think the first commit holds only one file and passes the other to the next commit?`,"Iced tea\nRecipe collection":`Did you think committing again with the same stage changes the previous commit's message?`},explanation:`Both files were staged with add, so the first commit, Add tofu, holds soup.txt and tea.txt together. The following commit has nothing on the stage to hold, so it is not made.`,card:`split`,output:`Add tofu
Recipe collection
`},{type:`explain`,id:`commit-path`,title:`commit with a file name`,body:'When you give a file name at the end, as in `git commit -m "message" file`, Git commits only that file\'s current (working folder) contents, whatever is on the stage. Even if you never added that file, or edited it again after adding, its latest contents go in as they are. Other files you staged do not go into this commit and stay on the stage. Only files already tracked can be named, so naming a new file that was never added stops with an error.',code:`# ~/recipe/  ← current directory
# ├── soup.txt
# └── tea.txt
# tea.txt contents:
#   green tea
# Current directory is a git repository.
# Committed above files as "Recipe collection"
echo "salt" >> soup.txt
echo "honey" >> tea.txt
git add .
echo "ice" >> tea.txt
git commit -m "Tea flavor" tea.txt
git status -s; git show HEAD:tea.txt`,capture:`last`,compare:`exact`,trace:['`echo "salt" >> soup.txt` → edits soup.txt','`echo "honey" >> tea.txt` → edits tea.txt too',"`git add .` → stages the current contents of both files",'`echo "ice" >> tea.txt` → edits tea.txt again after add. This line exists only in the working folder','`git commit -m "Tea flavor" tea.txt` → commits only the current contents of tea.txt. soup.txt, which was on the stage, is left out (the result shows only the last line\'s output)',"`git status -s; git show HEAD:tea.txt` → soup.txt is still on the stage → **M  soup.txt**. The committed tea.txt includes even the line added after add → **green tea**, **honey**, **ice**"],output:`M  soup.txt
green tea
honey
ice
`,mistake:`Thinking a commit with a file name also commits the whole stage. Only the named file goes in, so soup.txt, added along with it, waits for the next commit.`,in_code:'When AI tells you to commit a single file with `git commit -m "message" file`, that file\'s latest contents are committed even without add. After the commit, any file still showing a letter in the first column of `git status --short` was not committed and is still on the stage.'},{type:`example`,id:`theory-git-commit-ex7`,kind:`choice`,title:`Another file staged alongside`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/recipe/  ← current directory
# ├── rice.txt
# └── soup.txt
# Current directory is a git repository.
# Committed above files as "Recipe collection"
echo "tofu" >> soup.txt
git add soup.txt
echo "scallion" >> soup.txt
echo "2 cups water" >> rice.txt
git add rice.txt
git commit -m "Soup ingredients" soup.txt
git status --short`,capture:`last`,compare:`exact`,choices:[`M  rice.txt
 M soup.txt`,`(no output)`,` M soup.txt`,`M  rice.txt`],answer:`M  rice.txt`,feedback:{"M  rice.txt\n M soup.txt":`Did you think a commit with a file name commits only the contents of that file that were added?`,"(no output)":`Did you think a commit with a file name also commits the other files on the stage?`," M soup.txt":`Did you think commit commits only what is on the stage, regardless of the name you gave it?`},explanation:`soup.txt was named, so all its current contents, including the scallion added after add, are committed, and soup.txt disappears from the status. rice.txt, which was on the stage, does not go into this commit and stays M in the first column.`,card:`commit-path`,output:`M  rice.txt
`},{type:`summary`,points:["`git log` shows the newest commit first. `--oneline` gives a short hash and message, `--format=%s` only messages and `-2` the latest two. Hashes differ between computers.","HEAD is the latest commit. `git show HEAD:file` shows the whole file as recorded in that commit.","`git commit -am` includes only edits to tracked files. Stage new files first with `git add`.","`git log -- file` shows only the commits that changed that file, including the one that first recorded it.","`git commit --amend` rewrites the last commit (`--no-edit` keeps the message); do not use it on shared commits.",`commit makes one commit out of everything on the stage, so to split commits, alternate add and commit.`,'`git commit -m "message" file` commits only that file\'s current contents regardless of the stage, and leaves other staged files where they are.']}],covers:{"git-commit-01":[`log`],"git-commit-02":[`head-file`],"git-commit-03":[`commit-a`],"git-commit-04":[`log`,`log-path`],"git-commit-05":[`commit-a`,`amend`],"git-commit-06":[`log`,`split`],"git-commit-07":[`amend`,`split`,`head-file`],"git-commit-08":[`commit-a`,`head-file`],"git-commit-09":[`commit-a`,`split`],"git-commit-10":[`amend`,`head-file`],"git-commit-11":[`log-path`,`log`],"git-commit-12":[`commit-a`,`split`,`amend`],"git-commit-13":[`log`,`amend`],"git-commit-14":[`split`,`commit-a`,`log`],"git-commit-15":[`log`,`log-path`],"git-commit-16":[`amend`,`commit-a`],"git-commit-17":[`commit-a`,`split`,`commit-path`],"git-commit-18":[`commit-path`,`head-file`,`split`],"git-commit-19":[`amend`,`head-file`,`split`],"git-commit-20":[`commit-a`,`head-file`]}},{id:`theory-git-diff`,version:3,concept_id:`git-diff`,title:`Reading changes (diff)`,minutes:20,level:`입문`,steps:[{type:`explain`,id:`read-diff`,title:`Reading one diff chunk`,body:"A diff compares before and after, line by line. `git diff` shows edits that are not added yet in this form. `---` is the file name before the change (a) and `+++` after it (b), and `@@ -1,3 +1,3 @@` is the range: 3 lines from line 1 before become 3 lines from line 1 after. Below it, a line starting with `-` was removed, a line starting with `+` was inserted, and a line starting with a space is an unchanged surrounding line (context).",code:`# ~/market/  ← current directory
# └── list.txt
# list.txt contents:
#   milk
#   bread
#   eggs
# Current directory is a git repository.
# Committed above files as "Shopping list"
cat > list.txt <<'EOF'
milk
rye bread
eggs
EOF
git diff`,trace:["`cat > list.txt <<'EOF'` → writes the lines from the next one up to the `EOF` line as the new contents of list.txt. bread becomes rye bread","`git diff` → the first two output lines, `diff --git` and `index`, name the compared file and Git's internal codes, so skip them when reading","`--- a/list.txt`, `+++ b/list.txt` in the output → headers naming the file before and after the change","`@@ -1,3 +1,3 @@` in the output → 3 lines from line 1 before become 3 lines from line 1 after","`-bread`, `+rye bread` in the output → the bread line is removed and rye bread goes in its place. **milk** and **eggs**, which start with a space, stay the same"],output:`diff --git a/list.txt b/list.txt
index e4607be..74021dd 100644
--- a/list.txt
+++ b/list.txt
@@ -1,3 +1,3 @@
 milk
-bread
+rye bread
 eggs
`,mistake:"Reading both the `-` line and the `+` line as lines that remain. The `-` line is removed and the `+` line goes in where the diff shows it, so the changed file has no `-` line left.",in_code:"When AI shows a code edit as a diff, pairing up just the `-` and `+` lines tells you what changes. Editing one line shows up as one old line removed and one new line added."},{type:`explain`,id:`apply`,title:`Applying a diff, and rejection`,body:"`git apply file` applies the changes written in a diff file to the real file. The file after applying is the context lines and `+` lines joined in order from the top, with no `-` lines left. The numbers of `-` and `+` lines need not match, so 2 lines can become 3, as in `@@ -1,2 +1,3 @@`. When applying, Git looks for the spot where the context lines and `-` lines appear exactly as written in the current file, and if it cannot find one, it leaves the file alone and refuses with `patch does not apply`.",code:`# ~/market/  ← current directory
# ├── fix.diff
# └── list.txt
# list.txt contents:
#   milk
#   bread
# fix.diff contents:
#   --- a/list.txt
#   +++ b/list.txt
#   @@ -1,2 +1,3 @@
#   -milk
#   +soy milk
#   +banana
#    bread
git apply fix.diff
cat list.txt
git apply fix.diff`,trace:["Under `# fix.diff contents:` → a diff that removes milk and inserts soy milk and banana. As `@@ -1,2 +1,3 @@` says, 2 lines become 3","`git apply fix.diff` → applies the diff to list.txt. On success it prints nothing","`cat list.txt` → the context lines and `+` lines joined → **soy milk**, **banana**, **bread**","`git apply fix.diff` → applying the same diff again, the line to remove, milk, is no longer in the file, so it is refused → **error: list.txt: patch does not apply**. The file stays as it is"],output:`soy milk
banana
bread
error: patch failed: list.txt:1
error: list.txt: patch does not apply
`,mistake:"Thinking a diff changes a spot based only on line numbers. Git checks that the context lines and `-` lines match the current file exactly, and does not apply if they differ.",in_code:"A diff AI made from an older version of a file may not fit a file you have since edited. If applying is refused, compare the diff's context lines and `-` lines with the current file one by one."},{type:`example`,id:`theory-git-diff-ex1`,kind:`choice`,title:`A diff that removes the first line`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/market/  ← current directory
# ├── list.txt
# └── new.diff
# list.txt contents:
#   lime
#   pear
#   fig
# new.diff contents:
#   --- a/list.txt
#   +++ b/list.txt
#   @@ -1,3 +1,3 @@
#   -lime
#    pear
#    fig
#   +grape
git apply new.diff
cat list.txt`,choices:[`grape
pear
fig`,`pear
fig`,`pear
fig
grape`,`lime
pear
fig
grape`],answer:`pear
fig
grape`,feedback:{"lime\npear\nfig\ngrape":`Did you think lines starting with - also stay in the file?`,"grape\npear\nfig":`Did you think a + line goes into the spot of the removed - line?`,"pear\nfig":`Did you think + lines exist only in the diff and do not go into the file?`},explanation:`-lime is removed, and pear and fig, which start with a space, stay. +grape goes where the diff shows it, after fig, giving pear, fig, grape.`,card:`read-diff`,output:`pear
fig
grape
`},{type:`example`,id:`theory-git-diff-ex2`,kind:`choice`,title:`A file that changed in the meantime`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/market/  ← current directory
# ├── list.txt
# └── up.diff
# list.txt contents:
#   lime
#   fig
# up.diff contents:
#   --- a/list.txt
#   +++ b/list.txt
#   @@ -1,2 +1,2 @@
#    lime
#   -pear
#   +grape
git apply up.diff
cat list.txt`,capture:`last`,choices:[`lime
fig`,`lime
grape`,`lime
fig
grape`],answer:`lime
fig`,feedback:{"lime\ngrape":`Did you think the diff changes line 2 based only on the line number, not the line's contents?`,"lime\nfig\ngrape":`Did you think that if it cannot find the line to remove, it skips just that line and still adds the + line?`},explanation:`This diff says pear comes after lime, but the current file has no pear, so git apply refuses. When refused, the file does not change at all, so lime and fig appear as before.`,card:`apply`,output:`lime
fig
`},{type:`explain`,id:`apply-shift`,title:`It finds the spot even when line numbers shift`,body:"`git apply` uses the line numbers in @@ as a starting point and searches up and down for the spot where the context lines and `-` lines appear in the same order in the current file. So even if lines were added near the top after the diff was made and the numbers shifted, it applies at the spot where the contents match, without any notice. A chunk whose before-range starts at line 1, as in `@@ -1,2`, is matched only at the very start of the file, though, so it is refused if lines were added above it. A chunk with no context line after its last `-` or `+` line is likewise matched only at the very end of the file.",code:`# ~/market/  ← current directory
# ├── fix.diff
# ├── list.txt
# └── top.diff
# list.txt contents:
#   rice
#   nori
#   milk
#   bread
#   eggs
# fix.diff contents:
#   --- a/list.txt
#   +++ b/list.txt
#   @@ -2,3 +2,3 @@
#    milk
#   -bread
#   +rye bread
#    eggs
# top.diff contents:
#   --- a/list.txt
#   +++ b/list.txt
#   @@ -1,2 +1,2 @@
#   -nori
#   +nori roll
#    milk
git apply fix.diff
git apply top.diff
cat list.txt`,trace:["Under `# fix.diff contents:` → a diff made from a file that read nori, milk, bread, eggs, so the context line milk is line 2. The current file has rice added at the top, pushing milk down to line 3","Under `# top.diff contents:` → a diff that changes nori on line 1 to nori roll. It is `@@ -1,2 +1,2 @@`, so it starts at line 1","`git apply fix.diff` → line 2 is nori, which does not match, but it searches up and down and applies at line 3, where milk, bread and eggs follow in order. On success it prints nothing","`git apply top.diff` → a chunk starting at line 1 is matched only at the very start of the file, which is rice, so it is refused → **error: list.txt: patch does not apply**","`cat list.txt` → only bread became rye bread, and nori stays → **rice**, **nori**, **milk**, **rye bread**, **eggs**"],output:`error: patch failed: list.txt:1
error: list.txt: patch does not apply
rice
nori
milk
rye bread
eggs
`,mistake:"Thinking a diff is always refused if the line numbers in @@ differ from the current file. It finds the spot where the context and `-` lines match and applies there; it is refused only when the contents differ or when a line-1 or end-of-file chunk does not fit its spot.",in_code:"Even a diff AI made from an older version of a file applies as is if you only added lines near the top in the meantime (except chunks starting at line 1). After applying, check with `cat` or `git diff` that the right spot changed."},{type:`example`,id:`theory-git-diff-ex6`,kind:`choice`,title:`A list with a line added on top`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/market/  ← current directory
# ├── list.txt
# └── new.diff
# list.txt contents:
#   lime
#   apple
#   fig
#   chestnut
#   walnut
# new.diff contents:
#   --- a/list.txt
#   +++ b/list.txt
#   @@ -2,3 +2,3 @@
#    fig
#   -chestnut
#   +date
#    walnut
git apply new.diff
cat list.txt`,capture:`last`,choices:[`lime
apple
fig
date
walnut`,`lime
apple
fig
chestnut
walnut`,`lime
apple
date
chestnut
walnut`,`fig
date
walnut`],answer:`lime
apple
fig
date
walnut`,feedback:{"lime\napple\nfig\nchestnut\nwalnut":`Did you think git apply refuses when the line numbers in @@ differ from the current file?`,"lime\napple\ndate\nchestnut\nwalnut":`Did you think git apply ignores the contents and changes the spot at the line numbers written in @@?`,"fig\ndate\nwalnut":`Did you think only the lines written in the diff remain in the file after applying?`},explanation:`new.diff was made from a file where fig was line 2, but now lime has been added at the top, so fig is line 3. It is not a chunk starting at line 1, so git apply finds the spot where fig, chestnut and walnut follow in order and changes chestnut to date.`,card:`apply-shift`,output:`lime
apple
fig
date
walnut
`},{type:`explain`,id:`compare`,title:`Comparing what with what`,body:"Changes can be spread over three places: the last commit, the stage and the working folder. `git diff` compares the working folder with the stage and shows only changes not added yet, and `git diff --staged` (or its synonym `--cached`) compares the stage with the last commit and shows the changes that will go into the next commit. `git diff HEAD` compares the last commit directly with the working folder and shows both. Adding `--name-only` shows only file names instead of changed lines.",code:`# ~/market/  ← current directory
# └── list.txt
# Current directory is a git repository.
# Committed above files as "Shopping list"
echo "coupon" > coupon.txt
git add coupon.txt
echo "tofu" >> list.txt
git diff --name-only
git diff --staged --name-only
git diff HEAD --name-only`,trace:['`echo "coupon" > coupon.txt` → makes a new file',"`git add coupon.txt` → puts the new file on the stage",'`echo "tofu" >> list.txt` → edits tracked list.txt without adding it',"`git diff --name-only` → files that differ from the stage, not added yet → **list.txt**","`git diff --staged --name-only` → files that will go into the next commit → **coupon.txt**. A new file shows up here too once added","`git diff HEAD --name-only` → every file that differs from the last commit → **coupon.txt**, **list.txt**"],output:`list.txt
coupon.txt
coupon.txt
list.txt
`,mistake:"Thinking a change vanished because `git diff` shows nothing after add. The added change just moved to the stage, where `git diff --staged` shows it.",in_code:'Before handing a commit to AI, check what is actually staged with `git diff --staged`. If AI ran only `git diff` when asked to "show the changes", the result may be missing the changes that were added.'},{type:`example`,id:`theory-git-diff-ex3`,kind:`choice`,title:`A file edited again after add`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/market/  ← current directory
# ├── list.txt
# └── memo.txt
# Current directory is a git repository.
# Committed above files as "Shopping list"
echo "tofu" >> list.txt
git add list.txt
echo "scallion" >> list.txt
echo "coupon" >> memo.txt
git diff --cached --name-only`,choices:[`(no output)`,`list.txt`,`memo.txt`,`list.txt
memo.txt`],answer:`list.txt`,feedback:{"memo.txt":`Did you think --cached shows changes that are not added yet?`,"list.txt\nmemo.txt":`Did you think --cached shows every change since the last commit?`,"(no output)":`Did you think a file edited again after add drops off the stage?`},explanation:`--cached is the same as --staged and compares the stage with the last commit. The stage holds only list.txt with tofu added, while the scallion added later and memo.txt's coupon exist only in the working folder so far.`,card:`compare`,output:`list.txt
`},{type:`explain`,id:`stat`,title:`Skimming the scope with --stat`,body:"`git diff --stat` summarizes how many lines changed in each file instead of showing the lines. It draws one `+` per added line and one `-` per removed line (scaled down when there are many), and editing one line counts as one removed and one added. The last line totals the changed files and the added and removed lines. `git diff` compares only files Git tracks, so a new file that was never added does not appear. `printf 'line1\\nline2\\n' > file` writes the file fresh, splitting lines at each `\\n` (newline).",code:`# ~/market/  ← current directory
# └── list.txt
# list.txt contents:
#   milk
#   bread
#   eggs
# Current directory is a git repository.
# Committed above files as "Shopping list"
printf 'soy milk\\nbread\\n' > list.txt
echo "receipt" > bill.txt
git diff --stat
git status --short`,compare:`exact`,trace:["`printf 'soy milk\\nbread\\n' > list.txt` → writes list.txt fresh as two lines, soy milk and bread. milk becomes soy milk and the eggs line is gone",'`echo "receipt" > bill.txt` → makes a new file that is not added',"`git diff --stat` → milk→soy milk is one removed line and one added line, and eggs is one removed line, so list.txt shows **3 +--** (1 added, 2 removed). The total is **1 file changed, 1 insertion(+), 2 deletions(-)**, and the new file bill.txt does not appear","`git status --short` → status shows the new file separately → **?? bill.txt**"],output:` list.txt | 3 +--
 1 file changed, 1 insertion(+), 2 deletions(-)
 M list.txt
?? bill.txt
`,mistake:"Counting an edited line as 1 changed line. `--stat` counts the old line's removal and the new line's addition separately, so editing a single line shows `2 +-`.",in_code:"If AI edited several files, first skim the scope with `git diff --stat`, then look closely with `git diff file` only at files that changed more than expected. Check new files separately with `git status --short`."},{type:`example`,id:`theory-git-diff-ex4`,kind:`line`,title:`The line that summarizes the new file`,prompt:`Pick the line that prints the cart.txt | 1 + summary.`,code:`# ~/market/  ← current directory
# └── list.txt
# list.txt contents:
#   milk
#   bread
# Current directory is a git repository.
# Committed above files as "Shopping list"
printf 'milk\\nrye bread\\n' > list.txt
echo "coupon" > cart.txt
git diff --stat
git add cart.txt
git diff --stat
git diff --staged --stat`,choices:[`10`,`12`,`13`],answer:`13`,check:{type:`prints`,target:` cart.txt | 1 +
 1 file changed, 1 insertion(+)`},feedback:{10:`Did you think a new file that is not added also shows up in git diff?`,12:`Did you think an added new file shows up in git diff without options?`},explanation:`The git diff on lines 10 and 12 compares the stage with the working folder and shows only list.txt's 2 +-. cart.txt appears only after add puts it on the stage, on line 13, which compares the last commit with the stage.`,card:`compare`,output:` list.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
 list.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
 cart.txt | 1 +
 1 file changed, 1 insertion(+)
`},{type:`explain`,id:`show-grep`,title:`git show and picking lines with a pipe`,body:'`git show` shows the info of the last commit (HEAD) and the changes it made, as a diff. The `|` (pipe) in `command | command` passes the first command\'s output to the next one. `grep "^+"` keeps only lines starting with `+` (`^` is the start of the line), and `grep -v` does the opposite and removes matching lines. `grep -c` counts the matching lines, and with `-x` it counts only lines that are exactly that text in full.',code:`# ~/market/  ← current directory
# └── list.txt
# list.txt contents:
#   milk
# Current directory is a git repository.
# Committed above files as "Shopping list"
echo "tofu" >> list.txt
git commit -am "Add tofu"
git show | grep "^+"
git show | grep "^+" | grep -v "^+++"
grep -c -x "tofu" list.txt
grep -c -x "to" list.txt`,trace:['`echo "tofu" >> list.txt` → adds a line','`git commit -am "Add tofu"` → commits (the hash differs between computers)','`git show | grep "^+"` → only the lines of git show\'s output that start with `+` → the header **+++ b/list.txt** and **+tofu**','`git show | grep "^+" | grep -v "^+++"` → removes the header starting with `+++` from that → only **+tofu**','`grep -c -x "tofu" list.txt` → the number of lines exactly equal to tofu → **1**','`grep -c -x "to" list.txt` → `-x` needs the whole line to match, so the tofu line does not match → **0**'],output:`[main bccaa64] Add tofu
 1 file changed, 1 insertion(+)
+++ b/list.txt
+tofu
+tofu
1
0
`,mistake:'Thinking `grep "^+"` alone leaves only the added lines. The file name header `+++ b/…` also starts with +, so you must remove it separately with `grep -v "^+++"`.',in_code:"`git show` is the fastest way to see what the commit AI just made changed. When the output is long, AI often suggests picking just the lines you need with `| grep` as well."},{type:`example`,id:`theory-git-diff-ex5`,kind:`choice`,title:`Editing again after the commit`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/market/  ← current directory
# ├── bill.txt
# └── list.txt
# Current directory is a git repository.
# Committed above files as "Shopping list"
echo "nori" >> list.txt
git commit -am "Add nori"
echo "card" >> bill.txt
git show --name-only --format=`,capture:`last`,choices:[`list.txt`,`bill.txt`,`bill.txt
list.txt`,`(no output)`],answer:`list.txt`,feedback:{"bill.txt":`Did you think git show shows edits that are not committed yet?`,"bill.txt\nlist.txt":`Did you think git show shows every difference between the last commit and the working folder?`,"(no output)":`Did you think committed changes do not show up in git show either?`},explanation:`git show shows only what the last commit, Add nori, changed, so list.txt appears. bill.txt, edited after the commit, exists only in the working folder so far.`,card:`show-grep`,output:`list.txt
`},{type:`explain`,id:`save-diff`,title:`Saving a diff to a file and reading a line count of 1`,body:'`command > file` writes the text the command would print (error messages excluded) into the file instead of the screen. The `echo "text" > file` from lesson 1 also wrote echo\'s text into a file, and since it is the same `>`, an existing file is overwritten. So `git diff > cut.diff` saves the current diff to cut.diff and shows nothing on screen. When a line count in an @@ line is 1, the comma and 1 are dropped and only the starting line number is written, so `@@ -1,3 +1 @@` means 3 lines from line 1 before become the single line 1 after.',code:`# ~/market/  ← current directory
# └── list.txt
# list.txt contents:
#   milk
#   bread
#   eggs
# Current directory is a git repository.
# Committed above files as "Shopping list"
echo "tofu" > list.txt
git diff > cut.diff
ls; grep "^@@" cut.diff
echo "jam" >> list.txt
git diff > cut.diff
grep "^@@" cut.diff`,trace:['`echo "tofu" > list.txt` → writes list.txt, which had three lines, fresh as the single line tofu',"`git diff > cut.diff` → writes the diff into a new file, cut.diff, instead of the screen. Nothing appears on screen",'`ls; grep "^@@" cut.diff` → the new file is there → **cut.diff  list.txt**, and the saved diff\'s @@ line turns 3 lines into 1, so the after count is dropped → **@@ -1,3 +1 @@**','`echo "jam" >> list.txt` → adds a line, making two lines: tofu, jam',"`git diff > cut.diff` → `>`, so it overwrites cut.diff with the current diff",'`grep "^@@" cut.diff` → this time the after side has 2 lines, so the number is written → **@@ -1,3 +1,2 @@**'],output:`cut.diff  list.txt
@@ -1,3 +1 @@
@@ -1,3 +1,2 @@
`,mistake:"Reading the `+1` in `@@ -1,3 +1 @@` as '1 line added'. A number without a comma is the starting line number with the count of 1 dropped, so it means the changed file is the single line 1.",in_code:"If you save your edits with `git diff > file` to show AI or reapply later, `git apply file` applies the same changes. A diff that edits a one-line file shows only numbers, like `@@ -1 +1 @@`."},{type:`example`,id:`theory-git-diff-ex7`,kind:`choice`,title:`A diff that adds a line to a one-line file`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/market/  ← current directory
# └── cart.txt
# cart.txt contents:
#   apple
# Current directory is a git repository.
# Committed above files as "Cart"
echo "pear" >> cart.txt
git diff > add.diff
grep "^@@" add.diff`,capture:`last`,choices:[`(no output)`,`@@ -1 +1,2 @@`,`@@ -1,1 +1,2 @@`,`@@ -1,2 +1 @@`],answer:`@@ -1 +1,2 @@`,feedback:{"@@ -1,1 +1,2 @@":`Did you think the comma and 1 are still written when the line count is 1?`,"@@ -1,2 +1 @@":`Did you swap the before (-) and after (+) ranges of @@?`,"(no output)":"Did you think the diff only appears on screen and is not saved to the file even with `>`?"},explanation:"Adding pear turned a one-line file into two lines. Before is the single line 1, so the count is dropped: -1; after is two lines from line 1: +1,2. The diff was saved to add.diff with `>`, so grep finds that line.",card:`save-diff`,output:`@@ -1 +1,2 @@
`},{type:`summary`,points:["In a diff, `---` and `+++` are file name headers, `@@ -1,3 +1,3 @@` is the line range, `-` is a removed line, `+` an inserted line, and a line starting with a space is unchanged context.","The file after applying is the context lines and `+` lines joined from the top. `git apply` refuses and leaves the file alone if the context and `-` lines differ from the current file.","`git apply` finds the spot where the context and `-` lines match, so it applies even when line numbers shift. A chunk starting at line 1 is matched only at the very start, and a chunk with no trailing context only at the very end.","`git diff` shows changes not added yet, `--staged` (`--cached`) the changes for the next commit, and `git diff HEAD` both.","`--stat` counts changed lines per file, and an edited line counts as two, `+-`. New untracked files do not appear in `git diff`.",'`git show` is what the last commit changed. When picking added lines with `| grep "^+"`, remove the `+++` header with `grep -v`.',"`command > file` writes the text it would print into the file. When a line count in @@ is 1, the number is dropped, as in `@@ -1,3 +1 @@`."]}],covers:{"git-diff-01":[`read-diff`,`apply`],"git-diff-02":[`compare`],"git-diff-03":[`apply`,`show-grep`],"git-diff-04":[`read-diff`,`apply`],"git-diff-05":[`read-diff`,`apply`],"git-diff-06":[`stat`],"git-diff-07":[`compare`,`show-grep`],"git-diff-08":[`compare`,`stat`],"git-diff-09":[`read-diff`,`apply`,`stat`],"git-diff-10":[`apply`,`compare`],"git-diff-11":[`apply`,`read-diff`],"git-diff-12":[`read-diff`,`compare`,`stat`,`show-grep`],"git-diff-13":[`read-diff`,`apply`,`stat`,`show-grep`],"git-diff-14":[`read-diff`,`apply`,`stat`,`show-grep`],"git-diff-15":[`compare`,`stat`],"git-diff-16":[`read-diff`,`apply`,`apply-shift`],"git-diff-17":[`compare`,`save-diff`,`show-grep`],"git-diff-18":[`save-diff`,`compare`,`show-grep`],"git-diff-19":[`compare`,`show-grep`],"git-diff-20":[`compare`,`save-diff`,`apply`]}},{id:`theory-git-undo`,version:2,concept_id:`git-undo`,title:`Undoing changes`,minutes:20,level:`심화`,steps:[{type:`explain`,id:`restore`,title:`Throwing away edits: restore`,body:"`git restore file` throws away the edits in the working folder and returns that file to what is on the stage. If you never added it, the stage matches the last commit, so it returns to the last commit's contents. Giving `.` instead of a name, `git restore .` restores every tracked file in the current folder, but a new file that was never added is unknown to Git, so it is left alone. The older `git checkout -- file` does the same, and the thrown-away edits were never stored by Git, so they cannot be brought back.",code:`# ~/blog/  ← current directory
# ├── about.txt
# └── post.txt
# post.txt contents:
#   Title: Spring walk
# Current directory is a git repository.
# Committed above files as "Start blog"
echo "3 photos" >> post.txt
git add post.txt
echo "Comments on" >> post.txt
git restore post.txt
cat post.txt
git status --short`,compare:`exact`,trace:['`echo "3 photos" >> post.txt` → edits post.txt',"`git add post.txt` → copies the current contents, through 3 photos, to the stage",'`echo "Comments on" >> post.txt` → adds a line only in the working folder',"`git restore post.txt` → throws away the working folder edit and returns to the stage's contents","`cat post.txt` → the added 3 photos stays and only Comments on is gone → **Title: Spring walk**, **3 photos**","`git status --short` → the staged edit is still there, so **M** in the first column"],output:`Title: Spring walk
3 photos
M  post.txt
`,mistake:`Thinking restore means 'put aside for now'. The thrown-away edits are not stored anywhere, so you cannot get them back.`,in_code:'When AI says "to cancel the change, run `git restore file`", first check what will be thrown away with `git diff file`. For a broad command like `git restore .`, also look at `git status --short` to see which files will be affected.'},{type:`example`,id:`theory-git-undo-ex1`,kind:`choice`,title:`Restoring the whole folder`,prompt:`Pick the output of the last line when these commands run in order.`,code:`# ~/blog/  ← current directory
# ├── about.txt
# └── post.txt
# post.txt contents:
#   Title: First snow
# Current directory is a git repository.
# Committed above files as "Winter post"
echo "Place: park" >> post.txt
echo "Hobby: ski" >> about.txt
echo "draft" > sketch.txt
git restore .
git status --short; cat post.txt`,capture:`last`,compare:`exact`,choices:[`?? sketch.txt
Title: First snow`,`Title: First snow`,` M about.txt
?? sketch.txt
Title: First snow`],answer:`?? sketch.txt
Title: First snow`,feedback:{"Title: First snow":`Did you think git restore . also deletes untracked new files?`," M about.txt\n?? sketch.txt\nTitle: First snow":`Did you think git restore . restores only one file?`},explanation:`git restore . throws away the edits to both tracked files, post.txt and about.txt. The new file sketch.txt is unknown to Git, so it stays and shows as ??.`,card:`restore`,output:`?? sketch.txt
Title: First snow
`},{type:`explain`,id:`unstage`,title:`Taking a file off the stage only`,body:"`git restore --staged file` takes the file off the stage only. The working folder contents stay, so you do not lose your edits. An edited file goes back to its before-add state (M in the second column), and a new file that had been added for the first time becomes untracked again (??). `git restore` without `--staged` throws edits away, so always tell the two apart.",code:`# ~/blog/  ← current directory
# ├── about.txt
# └── post.txt
# post.txt contents:
#   Title: Spring walk
# Current directory is a git repository.
# Committed above files as "Start blog"
echo "3 photos" >> post.txt
echo "temp note" > memo.txt
git add .
git restore --staged post.txt
git status --short
cat post.txt`,compare:`exact`,trace:['`echo "3 photos" >> post.txt` → edits post.txt','`echo "temp note" > memo.txt` → makes a new file',"`git add .` → puts both files on the stage","`git restore --staged post.txt` → takes only post.txt off the stage","`git status --short` → memo.txt is still on the stage, so **A** in the first column, and post.txt has **M** in the second column, as before add","`cat post.txt` → the edits are still there → **Title: Spring walk**, **3 photos**"],output:`A  memo.txt
 M post.txt
Title: Spring walk
3 photos
`,mistake:"Leaving out `--staged`. `git restore post.txt` restores the working folder, not the stage, and throws your edits away.",in_code:'When AI says "take a file you added by mistake off with `git restore --staged file`", you do not lose the edits. The `git reset file` in older guides does the same.'},{type:`example`,id:`theory-git-undo-ex2`,kind:`choice`,title:`Unstaging a new file`,prompt:`Pick the output of the last line when these commands run in order.`,code:`# ~/blog/  ← current directory
# └── post.txt
# Current directory is a git repository.
# Committed above files as "Winter post"
echo "snowman" > photo.txt
git add photo.txt
git restore --staged photo.txt
git status --short; ls`,output:`?? photo.txt
photo.txt  post.txt
`,choices:[`post.txt`,`A  photo.txt
photo.txt  post.txt`,`photo.txt  post.txt`,`?? photo.txt
photo.txt  post.txt`],answer:`?? photo.txt
photo.txt  post.txt`,feedback:{"post.txt":`Did you think restore --staged deletes a new file from the folder?`,"A  photo.txt\nphoto.txt  post.txt":`Did you think a new file stays on the stage even after restore --staged?`,"photo.txt  post.txt":`Did you think that once unstaged, the file does not appear in status, like an unchanged file?`},explanation:`restore --staged takes photo.txt off the stage only. It was a new file added for the first time, so it becomes ?? again, and the file itself stays and shows in ls.`,card:`unstage`},{type:`explain`,id:`reset`,title:`Canceling a commit: the three kinds of reset`,body:"`HEAD~1` is the commit just before HEAD. `git reset --soft HEAD~1` cancels the commit by moving only the branch back one commit, leaving the commit's edits on the stage (M in the first column). Plain `git reset` (`--mixed`) also empties the stage, leaving the edits in the before-add state (M in the second column), and `--hard` overwrites the working folder too, so the edits are gone. Without a commit it uses HEAD, and none of the three options touches untracked new files.",code:`# ~/blog/  ← current directory
# ├── about.txt
# └── post.txt
# post.txt contents:
#   Title: Spring walk
# Current directory is a git repository.
# Committed above files as "Start blog"
echo "3 photos" >> post.txt
git commit -am "Add photos"
git reset --soft HEAD~1
git reset
git reset --hard
cat post.txt`,compare:`exact`,trace:['`echo "3 photos" >> post.txt` → edits post.txt','`git commit -am "Add photos"` → commits (the hash differs between computers)',"`git reset --soft HEAD~1` → moves the branch to Start blog, canceling the Add photos commit. The edit stays on the stage and nothing is printed","`git reset` → no commit given, so --mixed based on HEAD. It empties the stage and reports that the edit remains only in the working folder → **Unstaged changes after reset:**, **M post.txt**","`git reset --hard` → overwrites the working folder with HEAD too → **HEAD is now at … Start blog** (the hash differs between computers)","`cat post.txt` → 3 photos is gone → **Title: Spring walk**"],output:`[main aaa2842] Add photos
 1 file changed, 1 insertion(+)
Unstaged changes after reset:
M	post.txt
HEAD is now at dbfb31e Start blog
Title: Spring walk
`,mistake:"Thinking `--hard` only removes the commit. It also overwrites uncommitted edits in other files, and those edits cannot be recovered.",in_code:"When AI suggests reset, first check which option it uses. If only the commit message is wrong or you want to regroup commits, `--soft` is safe; if it includes `--hard`, first check `git status` for uncommitted edits."},{type:`example`,id:`theory-git-undo-ex3`,kind:`choice`,title:`Cancel and commit again`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/blog/  ← current directory
# └── post.txt
# Current directory is a git repository.
# Committed above files as "Winter post"
echo "Place: park" >> post.txt
git commit -am "Add place"
git reset --soft HEAD~1
git commit -m "Place and date"
git log --format=%s`,capture:`last`,choices:[`Place and date
Add place
Winter post`,`Winter post`,`Add place
Winter post`,`Place and date
Winter post`],answer:`Place and date
Winter post`,feedback:{"Place and date\nAdd place\nWinter post":`Did you think reset --soft leaves the commit in place instead of canceling it?`,"Winter post":`Did you think canceling with --soft also removes the edits, leaving nothing to commit again?`,"Add place\nWinter post":`Did you think the commit after reset reuses the canceled commit's message instead of the new one?`},explanation:`--soft cancels only the Add place commit and leaves the edit on the stage. So committing right away commits the same edit again with the new message Place and date.`,card:`reset`,output:`Place and date
Winter post
`},{type:`explain`,id:`reset-squash`,title:`Canceling several commits at once`,body:"`HEAD~2` is the commit two steps back from HEAD (`HEAD~1` is the one just before, and `HEAD~2` the one before that). `git reset --soft HEAD~2` moves the branch to that commit, canceling the latest two commits at once and leaving both commits' edits on the stage. So committing right away with `git commit -m` merges the two commits into one. A new file that was in those commits stays on the stage as A, and a new file put on the stage with add is tracked even before it is committed, so `git reset --hard` deletes it from the working folder too (only files never added stay).",code:`# ~/blog/  ← current directory
# └── post.txt
# post.txt contents:
#   Title: Spring walk
# Current directory is a git repository.
# Committed above files as "Start blog"
echo "3 photos" >> post.txt
git commit -am "Add photos"
echo "map" > map.txt
git add map.txt; git commit -m "Map"
git reset --soft HEAD~2
git status -s; git log --format=%s`,capture:`last`,compare:`exact`,trace:['`echo "3 photos" >> post.txt` → edits post.txt','`git commit -am "Add photos"` → makes the first commit','`echo "map" > map.txt` → makes a new file','`git add map.txt; git commit -m "Map"` → adds the new file and makes the second commit. Now HEAD is Map, HEAD~1 is Add photos and HEAD~2 is Start blog (the result shows only the last line\'s output)',"`git reset --soft HEAD~2` → moves the branch to Start blog, canceling both commits at once. All the edits stay on the stage","`git status -s; git log --format=%s` → the new file is staged as **A  map.txt** and the edited file as **M  post.txt**, and the history keeps only → **Start blog**. Committing now puts both edits into a single commit"],output:`A  map.txt
M  post.txt
Start blog
`,mistake:"Thinking `git reset --hard` leaves newly created files alone. Only files never added stay; map.txt, sitting on the stage as A like this, is tracked, so `--hard` deletes it from the working folder too.",in_code:"If several small commits piled up while working with AI, you can cancel them all at once with something like `git reset --soft HEAD~3` and commit again to tidy them into one. Use this only on commits not pushed to a server yet."},{type:`example`,id:`theory-git-undo-ex6`,kind:`choice`,title:`Using --hard while merging commits`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/blog/  ← current directory
# └── post.txt
# Current directory is a git repository.
# Committed above files as "Winter post"
echo "Place: park" >> post.txt
git commit -am "Add place"
echo "snowman" > snow.txt
git add snow.txt; git commit -m "Photo"
git reset --soft HEAD~2
echo "draft" > sketch.txt
git reset --hard
ls`,capture:`last`,choices:[`post.txt`,`post.txt  snow.txt`,`post.txt  sketch.txt`,`post.txt  sketch.txt  snow.txt`],answer:`post.txt  sketch.txt`,feedback:{"post.txt  sketch.txt  snow.txt":`Did you think git reset --hard leaves every newly created file alone?`,"post.txt":`Did you think git reset --hard deletes every file that is not in the last commit?`,"post.txt  snow.txt":`Did you think it deletes only files never added and keeps new files on the stage?`},explanation:`Once reset --soft HEAD~2 cancels both commits, snow.txt stays on the stage as A and is tracked. So the following reset --hard deletes snow.txt from the working folder too, leaving only sketch.txt, which was never added.`,card:`reset-squash`,output:`post.txt  sketch.txt
`},{type:`explain`,id:`revert`,title:`Undoing while keeping history: revert`,body:'`git revert HEAD` makes one more new commit that applies the last commit in reverse. It does not erase history; it records the undo as a `Revert "…"` commit, so it is safe even for commits already shared with others. Uncommitted edits to files unrelated to the reverted commit stay as they are, as long as they were not added. `--no-edit` skips the message editor and uses the default message.',code:`# ~/blog/  ← current directory
# ├── about.txt
# └── post.txt
# post.txt contents:
#   Title: Spring walk
# Current directory is a git repository.
# Committed above files as "Start blog"
echo "3 photos" >> post.txt
git commit -am "Add photos"
echo "Hobby: hiking" >> about.txt
git revert --no-edit HEAD
git log --format=%s
git status --short; cat post.txt`,compare:`exact`,trace:['`echo "3 photos" >> post.txt` → edits post.txt','`git commit -am "Add photos"` → makes the commit you will want to undo','`echo "Hobby: hiking" >> about.txt` → creates another, uncommitted edit','`git revert --no-edit HEAD` → a new commit applying Add photos in reverse → **Revert "Add photos"**, 1 line deleted (the hash differs between computers)','`git log --format=%s` → history is not erased but grows by one → **Revert "Add photos"**, **Add photos**, **Start blog**',"`git status --short; cat post.txt` → the edit to about.txt stays, M in the second column, and post.txt is → **Title: Spring walk**"],output:`[main aaa2842] Add photos
 1 file changed, 1 insertion(+)
[main 61ca918] Revert "Add photos"
 Date: Thu Oct 29 09:00:00 2026 +0900
 1 file changed, 1 deletion(-)
Revert "Add photos"
Add photos
Start blog
 M about.txt
Title: Spring walk
`,mistake:"Reaching for `git reset --hard HEAD~1` to get rid of a bad commit. The commit disappears, but the uncommitted edit to about.txt is wiped out along with it.",in_code:"When undoing a commit already pushed to a server, AI usually recommends `git revert`. Erasing history with reset would put you out of step with the history of others who received the same commit."},{type:`example`,id:`theory-git-undo-ex4`,kind:`choice`,title:`History after a revert`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/blog/  ← current directory
# └── post.txt
# Current directory is a git repository.
# Committed above files as "Winter post"
echo "Place: park" >> post.txt
git commit -am "Add place"
git revert --no-edit HEAD
git log --format=%s`,capture:`last`,choices:[`Revert "Add place"
Winter post`,`Revert "Add place"
Add place
Winter post`,`Winter post`,`Add place
Winter post`],answer:`Revert "Add place"
Add place
Winter post`,feedback:{"Winter post":`Did you think revert erases the last commit from history, like reset?`,"Add place\nWinter post":`Did you think revert restores only the files and leaves history unchanged?`,'Revert "Add place"\nWinter post':`Did you think revert swaps the reverted commit for a new one?`},explanation:`revert adds a new commit on top, Revert "Add place", which applies Add place in reverse. The original commit stays too, so three lines appear.`,card:`revert`,output:`Revert "Add place"
Add place
Winter post
`},{type:`explain`,id:`revert-older`,title:`Reverting an earlier commit`,body:"By naming a commit, as in `git revert HEAD~1` (the commit just before), you can revert a commit other than the last one. A new commit applying only that commit's changes in reverse appears on top, and the contents of commits made after it stay (if a later commit changed the same lines again, it can conflict). But if a file the reverted commit changed has uncommitted edits, revert refuses to start so as not to overwrite them. The same goes if even one edit is staged, and when it stops, both history and files stay as they were.",code:`# ~/blog/  ← current directory
# ├── about.txt
# └── post.txt
# post.txt contents:
#   Title: Spring walk
# Current directory is a git repository.
# Committed above files as "Start blog"
echo "3 photos" >> post.txt
git commit -am "Add photos"
echo "Hobby: hiking" >> about.txt
git commit -am "Add hobby"
git revert --no-edit HEAD~1
git log --format=%s; cat post.txt`,capture:`last`,trace:['`echo "3 photos" >> post.txt` → edits post.txt','`git commit -am "Add photos"` → makes the commit you will revert later','`echo "Hobby: hiking" >> about.txt` → this time edits about.txt','`git commit -am "Add hobby"` → one more commit piles on top. Now HEAD is Add hobby and HEAD~1 is Add photos',"`git revert --no-edit HEAD~1` → makes a new commit applying only Add photos in reverse (the result shows only the last line's output)",'`git log --format=%s; cat post.txt` → **Revert "Add photos"** is added on top and Add hobby stays. post.txt is → **Title: Spring walk**, and about.txt keeps Hobby: hiking'],output:`Revert "Add photos"
Add hobby
Add photos
Start blog
Title: Spring walk
`,mistake:`Running revert while the same file the reverted commit changed has edits. revert stops without starting and nothing changes, so commit those edits first and run it again.`,in_code:'When AI says "revert only the commit that caused the problem" and gives you `git revert hash`, pointing to it by position, as in `HEAD~1` or `HEAD~2`, works the same. Before running it, check with `git status --short` that there are no uncommitted edits.'},{type:`example`,id:`theory-git-undo-ex7`,kind:`choice`,title:`With the same file edited`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/blog/  ← current directory
# ├── about.txt
# └── post.txt
# Current directory is a git repository.
# Committed above files as "Winter post"
echo "Place: park" >> post.txt
git commit -am "Add place"
echo "Hobby: ski" >> about.txt
git commit -am "Add hobby"
echo "Weather: sunny" >> post.txt
git revert --no-edit HEAD~1
git log --format=%s`,capture:`last`,choices:[`Add hobby
Add place
Winter post`,`Revert "Add place"
Add hobby
Add place
Winter post`,`Revert "Add hobby"
Add hobby
Add place
Winter post`,`Add hobby
Winter post`],answer:`Add hobby
Add place
Winter post`,feedback:{'Revert "Add place"\nAdd hobby\nAdd place\nWinter post':`Did you think revert goes ahead even when a file the reverted commit changed has uncommitted edits?`,'Revert "Add hobby"\nAdd hobby\nAdd place\nWinter post':`Did you think HEAD~1 points to the last commit?`,"Add hobby\nWinter post":`Did you think revert erases that commit from history, like reset?`},explanation:`HEAD~1 is Add place, and that commit changed post.txt. post.txt has an uncommitted weather line, so revert stops without starting and the history stays at three commits.`,card:`revert-older`,output:`Add hobby
Add place
Winter post
`},{type:`explain`,id:`restore-source`,title:`Returning just one file to an earlier commit`,body:"`git restore --source=HEAD~1 file` brings only that file into the working folder with its contents from the commit just before, leaving the commit history and other files alone. `git show HEAD~1:file > file` gives the same result by writing the old contents over the file (`command > file` writes the text the command would print into that file instead). The older `git checkout HEAD~1 -- file` also puts the same contents on the stage. Plain `git restore file` without `--source` restores from the stage, so nothing changes for a file you just committed.",code:`# ~/blog/  ← current directory
# ├── about.txt
# └── post.txt
# post.txt contents:
#   Title: Spring walk
# Current directory is a git repository.
# Committed above files as "Start blog"
echo "Title: Summer sea" > post.txt
echo "Hobby: swimming" >> about.txt
git commit -am "Summer post"
git restore --source=HEAD~1 post.txt
git show HEAD~1:about.txt > about.txt
git status --short; cat post.txt`,compare:`exact`,trace:['`echo "Title: Summer sea" > post.txt` → changes post.txt to a new title','`echo "Hobby: swimming" >> about.txt` → adds a line to about.txt too','`git commit -am "Summer post"` → records the edits to both files in one commit (the hash differs between computers)',"`git restore --source=HEAD~1 post.txt` → brings in only post.txt with its contents from the commit just before (Start blog)","`git show HEAD~1:about.txt > about.txt` → writes about.txt from the commit just before into the file instead of the screen, overwriting it","`git status --short; cat post.txt` → both files now differ from the last commit, M in the second column; history is unchanged and post.txt is → **Title: Spring walk**"],output:`[main f8d2655] Summer post
 2 files changed, 2 insertions(+), 1 deletion(-)
 M about.txt
 M post.txt
Title: Spring walk
`,mistake:"Using `git revert` or `git reset --hard HEAD~1` to restore one file. revert undoes every file in the commit, and reset --hard undoes the commit itself, changing things you did not need to.",in_code:"When AI has broken one file, first look at the old contents with `git show HEAD~1:file`, and if they are right, bring them back with `git restore --source=HEAD~1 file`. Afterwards, record a new commit with add and commit as usual."},{type:`example`,id:`theory-git-undo-ex5`,kind:`choice`,title:`A title changed twice`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/blog/  ← current directory
# └── post.txt
# post.txt contents:
#   Title: First snow
# Current directory is a git repository.
# Committed above files as "Winter post"
echo "Title: Snowflake" > post.txt
git commit -am "Change title"
echo "Title: Heavy snow" > post.txt
git commit -am "Change title again"
git restore --source=HEAD~1 post.txt
cat post.txt`,capture:`last`,choices:[`Title: Snowflake`,`Title: First snow`,`Title: Heavy snow`],answer:`Title: Snowflake`,feedback:{"Title: First snow":`Did you think HEAD~1 points to the very first commit?`,"Title: Heavy snow":`Did you think restore still restores from the stage even when given --source?`},explanation:`HEAD is the last commit, Change title again, and HEAD~1 is the one just before it, Change title. --source=HEAD~1 brings in that commit's post.txt, so you get Title: Snowflake.`,card:`restore-source`,output:`Title: Snowflake
`},{type:`summary`,points:["`git restore file` throws away edits and returns to the stage's contents (the last commit, if not added). `git restore .` covers every tracked file and leaves new files alone.","`git restore --staged file` takes a file off the stage only. The contents stay, and a new file becomes ?? again.","`git reset --soft HEAD~1` leaves the edits on the stage, plain reset leaves them in the working folder, and `--hard` wipes out even uncommitted edits.","`git reset --soft HEAD~2` cancels two commits at once so you can commit them again as one. A new file left on the stage as A is deleted from the working folder too by `--hard`.","`git revert --no-edit HEAD` adds a new commit applied in reverse, undoing while keeping history.","`git revert HEAD~1` reverses only that earlier commit. If a file it changed has uncommitted edits, it stops without starting.","To return just one file to an old commit, use `git restore --source=HEAD~1 file`, `git checkout HEAD~1 -- file` or `git show HEAD~1:file > file`."]}],covers:{"git-undo-01":[`restore`],"git-undo-02":[`unstage`],"git-undo-03":[`restore`,`unstage`,`reset`],"git-undo-04":[`reset`,`revert`],"git-undo-05":[`reset`],"git-undo-06":[`restore`,`reset`,`revert`,`restore-source`],"git-undo-07":[`reset`,`unstage`],"git-undo-08":[`unstage`,`restore`,`reset`],"git-undo-09":[`restore`,`restore-source`],"git-undo-10":[`reset`,`unstage`],"git-undo-11":[`revert`],"git-undo-12":[`reset`],"git-undo-13":[`unstage`,`reset`],"git-undo-14":[`revert`,`restore-source`],"git-undo-15":[`restore`,`unstage`],"git-undo-16":[`restore-source`,`reset`],"git-undo-17":[`reset`,`unstage`],"git-undo-18":[`revert`,`reset`,`restore-source`],"git-undo-19":[`unstage`,`reset`,`reset-squash`],"git-undo-20":[`revert`,`revert-older`,`restore-source`,`reset`]}},{id:`theory-git-branch`,version:3,concept_id:`git-branch`,title:`Branches and merging`,minutes:20,level:`중급`,steps:[{type:`explain`,id:`branch`,title:`A branch is a fork in the history`,body:"A branch is a name tag on the commit history and a fork in that history. At first there is only the default branch, main; `git branch` lists the branches and puts `*` before the one you are on. `git switch -c name` creates a new branch forking from the current commit and moves to it, and commits after that pile up only on the current branch. When you come back with `git switch main`, Git changes the files in the working folder to the contents of main's last commit.",code:`# ~/poster/  ← current directory
# └── color.txt
# color.txt contents:
#   Background: white
# Current directory is a git repository.
# Committed above files as "Poster draft"
git switch -c dark
echo "Background: black" > color.txt
git commit -am "Dark background"
git switch main
cat color.txt
git branch`,trace:["`git switch -c dark` → creates the dark branch and moves to it → **Switched to a new branch 'dark'**",'`echo "Background: black" > color.txt` → changes the background','`git commit -am "Dark background"` → the commit piles up on the dark branch. The **[dark …]** at the start of the output is the branch it was committed to (the hash differs between computers)',"`git switch main` → comes back to main → **Switched to branch 'main'**","`cat color.txt` → the file changes to the contents of main's last commit → **Background: white**","`git branch` → the branch list → dark and main, with `*` before main, where you are now"],output:`Switched to a new branch 'dark'
[dark 1d2dc5d] Dark background
 1 file changed, 1 insertion(+), 1 deletion(-)
Switched to branch 'main'
Background: white
  dark
* main
`,mistake:"Thinking of a branch as a copy of the folder. dark's commit is not gone; it stays on dark, so `git switch dark` brings back Background: black.",in_code:'When AI says "experiment on a new branch", it means try things without touching main. The `git checkout -b name` in older guides does the same, and depending on Git settings the default branch may be master, so check the name with `git branch` first.'},{type:`example`,id:`theory-git-branch-ex1`,kind:`choice`,title:`A commit made on another branch`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/game/  ← current directory
# └── rules.txt
# rules.txt contents:
#   3 lives
# Current directory is a git repository.
# Committed above files as "Draft rules"
git switch -c hard
echo "1 life" > rules.txt
git commit -am "Hard mode"
git switch main
git log --format=%s`,capture:`last`,choices:[`Draft rules`,`Hard mode
Draft rules`,`Hard mode`],answer:`Draft rules`,feedback:{"Hard mode\nDraft rules":`Did you think a commit made on another branch also piles up in main's history?`,"Hard mode":`Did you think switching branches erases the earlier history and leaves only the last commit?`},explanation:`The Hard mode commit was made while on the hard branch, so it piles up only on hard. git log after coming back to main shows main's history, so only Draft rules appears.`,card:`branch`,output:`Draft rules
`},{type:`explain`,id:`switch-error`,title:`A name that does not exist and one that already does`,body:"`git switch name` without `-c` only moves to an existing branch, so given a name that does not exist (and is not on the remote repository either), it does not create one and stops with the error `fatal: invalid reference` (no such name). Conversely, `git switch -c name` is only for creating a new branch, so given a name that already exists, it stops with the error `fatal: a branch named 'name' already exists` and does not move to that branch either. In both cases nothing changes and you stay on the current branch.",code:`# ~/poster/  ← current directory
# └── color.txt
# Current directory is a git repository.
# Committed above files as "Poster draft"
git switch -c dark
git switch main
git switch -c dark
git switch light
git branch`,capture:`last`,trace:["`git switch -c dark` → creates dark and moves to it","`git switch main` → comes back to main","`git switch -c dark` → dark already exists → **fatal: a branch named 'dark' already exists**. It neither creates a new one nor moves to dark","`git switch light` → there is no branch called light → **fatal: invalid reference: light**. There is no `-c`, so it does not create one","`git branch` → there are only two branches, dark and main, and `*` is still before main (the result shows only the last line's output)"],output:`  dark
* main
`,mistake:"Using `git switch -c name` to go to an existing branch. It stops with an error and you stay on the current branch, so to move to an existing branch use `git switch name` without `-c`.",in_code:"If the `git switch name` AI gave you errors out, the branch does not exist yet, so check the list with `git branch` first. If you carry on and commit without checking, the commit piles up on your original branch."},{type:`example`,id:`theory-git-branch-ex6`,kind:`choice`,title:`Trying to move to hard and easy`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/game/  ← current directory
# └── rules.txt
# rules.txt contents:
#   3 lives
# Current directory is a git repository.
# Committed above files as "Draft rules"
git switch -c hard
echo "1 life" > rules.txt
git commit -am "Hard mode"
git switch main
git switch -c hard
git switch easy
git branch; cat rules.txt`,capture:`last`,choices:[`* easy
  hard
  main
1 life`,`  hard
* main
3 lives`,`* hard
  main
1 life`,`* easy
  hard
  main
3 lives`],answer:`  hard
* main
3 lives`,feedback:{"* hard\n  main\n1 life":`Did you think giving -c an existing name moves you to that branch?`,"* easy\n  hard\n  main\n3 lives":`Did you think git switch without -c also creates a branch that does not exist?`,"* easy\n  hard\n  main\n1 life":`Did you think -c moves to an existing branch and switch without -c creates a missing one?`},explanation:`hard already exists, so git switch -c hard stops with an error, and easy does not exist, so git switch easy also stops with an error. Neither changes anything, so you stay on main, and rules.txt is main's 3 lives.`,card:`switch-error`,output:`  hard
* main
3 lives
`},{type:`explain`,id:`carry`,title:`Uncommitted edits come along`,body:"A branch is a name pointing to a commit, so edits not committed yet belong to no branch and stay in the working folder. So if you switch branches with edits in place, those edits come along as they are. To keep edits on one branch only, commit before switching. When the edits could be lost because they clash with the other branch's contents, Git refuses `git switch` and tells you to commit or stash (put them aside for a while).",code:`# ~/poster/  ← current directory
# ├── color.txt
# └── title.txt
# Current directory is a git repository.
# Committed above files as "Poster draft"
git switch -c dark
echo "Subtitle: night" >> title.txt
echo "star drawing" > stars.txt
git switch main
cat title.txt; ls`,capture:`last`,trace:["`git switch -c dark` → creates dark and moves to it",'`echo "Subtitle: night" >> title.txt` → edits a tracked file without committing','`echo "star drawing" > stars.txt` → makes a new file too',"`git switch main` → the edits do not clash with main's contents, so it switches with them in place. It names the edited file and then shows **Switched to branch 'main'** (the result shows only the last line's output)","`cat title.txt; ls` → the edit is still there on main → **Subtitle: night**, and the new file came along too → **color.txt  stars.txt  title.txt**"],output:`Subtitle: night
color.txt  stars.txt  title.txt
`,mistake:`Thinking uncommitted edits stay on the original branch when you switch. The edits live in the working folder, so they follow you to whatever branch you go to.`,in_code:"When AI tells you to switch branches, first check `git status --short` for leftover edits. If you commit after switching, those edits pile up on the branch you moved to."},{type:`example`,id:`theory-git-branch-ex2`,kind:`choice`,title:`Files after switching`,prompt:`Pick the output of the last line when these commands run in order.`,code:`# ~/game/  ← current directory
# └── rules.txt
# rules.txt contents:
#   3 lives
# Current directory is a git repository.
# Committed above files as "Draft rules"
git switch -c hard
echo "1 life" > rules.txt
git commit -am "Hard mode"
echo "2x enemies" > enemy.txt
git switch main
ls; cat rules.txt`,capture:`last`,output:`enemy.txt  rules.txt
3 lives
`,choices:[`rules.txt
1 life`,`enemy.txt  rules.txt
3 lives`,`rules.txt
3 lives`,`enemy.txt  rules.txt
1 life`],answer:`enemy.txt  rules.txt
3 lives`,feedback:{"rules.txt\n3 lives":`Did you think an uncommitted new file also stays on the hard branch?`,"enemy.txt  rules.txt\n1 life":`Did you think the file contents still follow hard's commit after switching to main?`,"rules.txt\n1 life":`Did you think switching branches leaves the working folder as is and only makes new files disappear?`},explanation:`The committed 1 life stays on hard, so coming to main returns rules.txt to 3 lives. The uncommitted new file enemy.txt belongs to no branch, so it comes along as is.`,card:`carry`},{type:`explain`,id:`merge`,title:`merge brings commits into the current branch`,body:"`git merge name` brings the commits on the named branch into the current branch. So you first switch to the receiving branch and then merge. If the current branch has no new commits in the meantime, Git just moves the current branch forward to the other branch's commit; this is called a fast-forward. If there is nothing to bring in, only `Already up to date.` appears and nothing changes.",code:`# ~/poster/  ← current directory
# └── color.txt
# color.txt contents:
#   Background: white
# Current directory is a git repository.
# Committed above files as "Poster draft"
git switch -c dark
echo "Background: black" > color.txt
git commit -am "Dark background"
git merge dark
git switch main
git merge dark`,trace:["`git switch -c dark` → creates dark and moves to it",'`echo "Background: black" > color.txt` → changes the background','`git commit -am "Dark background"` → commits on dark',"`git merge dark` → the current branch is dark, so it is like bringing in itself → **Already up to date.**","`git switch main` → switches to the receiving branch, main","`git merge dark` → main has no new commits, so main moves forward to dark's commit → **Updating …**, **Fast-forward** and a summary of changed lines (the two hashes after Updating differ between computers)"],output:`Switched to a new branch 'dark'
[dark 1d2dc5d] Dark background
 1 file changed, 1 insertion(+), 1 deletion(-)
Already up to date.
Switched to branch 'main'
Updating 83d9a08..1d2dc5d
Fast-forward
 color.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
`,mistake:"Running `git merge main` on main. Putting the current branch where the branch to bring in goes shows only `Already up to date.` and brings in nothing.",in_code:"When AI's instructions say \"merge dark into main\", it means run `git merge dark` on main. Reading `git merge X` as 'bring X into the current branch' keeps the direction straight."},{type:`example`,id:`theory-git-branch-ex3`,kind:`line`,title:`The line that says already up to date`,prompt:`Pick the line that prints Already up to date.`,code:`# ~/game/  ← current directory
# └── rules.txt
# rules.txt contents:
#   3 lives
# Current directory is a git repository.
# Committed above files as "Draft rules"
git switch -c hard
echo "1 life" > rules.txt
git commit -am "Hard mode"
git merge main
git switch main
git merge hard`,choices:[`10`,`11`,`12`],answer:`10`,check:{type:`prints`,target:`Already up to date.`},feedback:{11:`Did you think the command that switches to main reports there is nothing to merge?`,12:`Did you think hard's commit already went into main on line 10?`},explanation:`Line 10 brings main into hard, but main has no commits that hard lacks, so only Already up to date. appears. hard's commit comes in by fast-forward only on line 12, after switching to main.`,card:`merge`,output:`Switched to a new branch 'hard'
[hard fda27ec] Hard mode
 1 file changed, 1 insertion(+), 1 deletion(-)
Already up to date.
Switched to branch 'main'
Updating c1d0e2d..fda27ec
Fast-forward
 rules.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
`},{type:`explain`,id:`switch-refuse`,title:`It stops if edits would be overwritten`,body:"If you try to switch branches while a committed file has new, uncommitted edits, and that file's contents differ on the target branch, switching would overwrite your edits, so Git refuses `git switch`. The same happens when the file does not exist at all on the target branch and would be deleted. When refused, nothing changes: you stay on the original branch and the edits remain. `git merge` uses the same rule: it stops if a file the merge would change has uncommitted edits, and goes ahead leaving edits alone in files the merge does not touch.",code:`# ~/poster/  ← current directory
# └── color.txt
# color.txt contents:
#   Background: white
# Current directory is a git repository.
# Committed above files as "Poster draft"
git switch -c dark
echo "Background: black" > color.txt
git commit -am "Dark background"
echo "Background: gray" > color.txt
git switch main
git branch; cat color.txt`,capture:`last`,trace:["`git switch -c dark` → creates dark and moves to it",'`echo "Background: black" > color.txt` → changes the background','`git commit -am "Dark background"` → commits on dark. Now color.txt differs between dark and main','`echo "Background: gray" > color.txt` → edits the committed file again without committing',"`git switch main` → switching would let main's Background: white overwrite this edit, so it refuses. It names the file that would be overwritten and tells you to commit or stash (put it aside for a while) (the result shows only the last line's output)","`git branch; cat color.txt` → `*` is still before dark, and the edit is still there → **Background: gray**"],output:`* dark
  main
Background: gray
`,mistake:"Carrying on as if you switched to main without noticing the refusal. Nothing changed, so check the current branch with `git branch`, commit the edits and switch again.",in_code:`If AI told you to switch branches and it was refused, the edited file has different contents on the target branch. If the edited file is the same on both branches, or a merge does not touch it, it goes ahead carrying the edits.`},{type:`example`,id:`theory-git-branch-ex7`,kind:`choice`,title:`Merging with another file edited`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/game/  ← current directory
# ├── map.txt
# └── rules.txt
# rules.txt contents:
#   3 lives
# Current directory is a git repository.
# Committed above files as "Draft rules"
git switch -c hard
echo "1 life" > rules.txt
git commit -am "Hard mode"
git switch main
echo "cave" >> map.txt
git merge hard
cat rules.txt map.txt`,capture:`last`,choices:[`1 life
cave`,`3 lives
cave`,`1 life`,`3 lives`],answer:`1 life
cave`,feedback:{"3 lives\ncave":`Did you think git merge stops if there is any uncommitted edit at all?`,"1 life":`Did you think merging erases uncommitted edits?`,"3 lives":`Did you think the merge stops and also throws away your edits?`},explanation:`The merge changes only rules.txt, which hard changed, and the uncommitted edit is in map.txt, which the merge does not touch. So merge does not stop and goes ahead as a fast-forward, and map.txt's cave stays too.`,card:`switch-refuse`,output:`1 life
cave
`},{type:`explain`,id:`merge-commit`,title:`Commits on both sides make a merge commit`,body:"When both branches have their own new commits, simply moving forward is not possible, so Git makes a new merge commit that joins the two forks. Git then opens an editor for the message, and adding `--no-edit` commits right away with a default message like `Merge branch 'dark'`. If the branches edited different files or lines far apart, both branches' changes come in, but if they edited adjacent lines or added lines at the same spot, Git cannot combine them and stops, even though they are not the same line. Conversely, running `git merge main` on a work branch lets you bring main's new commits into the work branch first.",code:`# ~/poster/  ← current directory
# ├── color.txt
# └── title.txt
# Current directory is a git repository.
# Committed above files as "Poster draft"
git switch -c dark
echo "Background: black" > color.txt
git commit -am "Dark background"
git switch main
echo "Subtitle: night" >> title.txt
git commit -am "Subtitle"
git merge --no-edit dark`,capture:`last`,trace:["`git switch -c dark` → creates dark and moves to it",'`echo "Background: black" > color.txt` → changes color.txt on dark','`git commit -am "Dark background"` → commits on dark',"`git switch main` → comes back to main",'`echo "Subtitle: night" >> title.txt` → on main, edits title.txt instead','`git commit -am "Subtitle"` → main gets a new commit too, so the two branches fork (the result shows only the last command\'s output)',"`git merge --no-edit dark` → it cannot just move forward, so it makes a merge commit → **Merge made by the 'ort' strategy.** (ort is the name of Git's merging method) and a summary of the color.txt change that came in from dark"],output:`Merge made by the 'ort' strategy.
 color.txt | 1 +
 1 file changed, 1 insertion(+)
`,mistake:`Thinking a merge commit means the incoming branch overwrites the current branch's commits. A merge commit only joins the two forks, so both branches' commits and changes remain.`,in_code:'When AI says "get main\'s latest changes first", it means run `git merge main` on your work branch. Bringing them in that way lets you resolve any conflicts on the work branch, keeping main safe, and makes merging the work branch into main easier later.'},{type:`example`,id:`theory-git-branch-ex4`,kind:`choice`,title:`Two files after the merge`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/game/  ← current directory
# ├── map.txt
# └── rules.txt
# rules.txt contents:
#   3 lives
# Current directory is a git repository.
# Committed above files as "Draft rules"
git switch -c hard
echo "1 life" > rules.txt
git commit -am "Hard mode"
git switch main
echo "cave" >> map.txt
git commit -am "Expand map"
git merge --no-edit hard
cat rules.txt map.txt`,capture:`last`,choices:[`1 life
cave`,`3 lives
cave`,`1 life`],answer:`1 life
cave`,feedback:{"3 lives\ncave":`Did you think the incoming branch's changes do not come in even after merging?`,"1 life":`Did you think merging turns every file into the incoming branch's contents?`},explanation:`The two branches edited different files, so a merge commit is made without conflict. main now has both hard's 1 life and main's cave.`,card:`merge-commit`,output:`1 life
cave
`},{type:`explain`,id:`conflict`,title:`Editing the same line causes a conflict`,body:"When two branches edit the same line differently and you merge them, Git cannot decide which to keep, so it stops the merge. That file gets both versions written in, with markers. From `<<<<<<< HEAD` to `=======` is the current branch (ours), and from `=======` to `>>>>>>> dark` is the incoming branch (theirs). Rewrite the file to what you want, or pick one side with `git checkout --ours file` or `git checkout --theirs file`, then finish with add and commit; to call the merge off, use `git merge --abort`.",code:`# ~/poster/  ← current directory
# └── color.txt
# color.txt contents:
#   Background: white
# Current directory is a git repository.
# Committed above files as "Poster draft"
git switch -c dark
echo "Background: black" > color.txt
git commit -am "Dark background"
git switch main
echo "Background: red" > color.txt
git commit -am "Red background"
git merge dark; cat color.txt`,capture:`last`,trace:["`git switch -c dark` → creates dark and moves to it",'`echo "Background: black" > color.txt` → on dark, changes the first line to black','`git commit -am "Dark background"` → commits on dark',"`git switch main` → comes back to main",'`echo "Background: red" > color.txt` → on main, changes the same line to red','`git commit -am "Red background"` → commits on main (the result shows only the last line\'s output)',"`git merge dark; cat color.txt` → the same line collides, giving **CONFLICT (content): Merge conflict in color.txt** and a note that the automatic merge failed. The file has HEAD's (main's) **Background: red** on top and dark's **Background: black** below, with markers"],output:`Auto-merging color.txt
CONFLICT (content): Merge conflict in color.txt
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
Background: red
=======
Background: black
>>>>>>> dark
`,mistake:"Running `git add` without removing the markers. add only declares 'this file is resolved', so the `<<<<<<<` lines get committed as they are.",in_code:"`git checkout --theirs file` switches to the incoming side's (dark's) file and `--ours` to the current branch's (main's). After handing a conflict to AI, always check with `cat` or `git diff` for leftover `<<<<<<<` markers before committing."},{type:`example`,id:`theory-git-branch-ex5`,kind:`choice`,title:`Picking their side`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/game/  ← current directory
# └── rules.txt
# rules.txt contents:
#   3 lives
# Current directory is a git repository.
# Committed above files as "Draft rules"
git switch -c hard
echo "1 life" > rules.txt
git commit -am "Hard mode"
git switch main
echo "5 lives" > rules.txt
git commit -am "Easy mode"
git merge hard
git checkout --theirs rules.txt
cat rules.txt`,capture:`last`,choices:[`3 lives`,`<<<<<<< HEAD
5 lives
=======
1 life
>>>>>>> hard`,`1 life`,`5 lives`],answer:`1 life`,feedback:{"5 lives":`Did you think theirs points to the current branch, main?`,"3 lives":`Did you think --theirs brings back the contents from before the two branches forked?`,"<<<<<<< HEAD\n5 lives\n=======\n1 life\n>>>>>>> hard":`Did you think --theirs leaves the file unchanged with the conflict markers still in it?`},explanation:`You are merging hard into main, so ours is the current branch, main, and theirs is the incoming hard. --theirs switches to hard's file, so only 1 life remains.`,card:`conflict`,output:`1 life
`},{type:`summary`,points:["A branch is a fork in the history. Create and move to one with `git switch -c name`, and commits pile up only on the current branch. `git branch` puts `*` before the current branch.","Giving `git switch` a name that does not exist, or `git switch -c` a name that already does, stops with an error and leaves you on the current branch.",`Switching branches turns the files into that branch's last commit, while uncommitted edits and new files come along as they are.`,"`git merge X` brings X into the current branch. Switch to the receiving side first; if there is nothing to bring in, it says `Already up to date.`.",`If a file the target branch or merge would overwrite has uncommitted edits, switch and merge stop. Edits in untouched files are left alone and it goes ahead.`,"With no new commits on the current branch you get a fast-forward, and with commits on both sides a merge commit. `--no-edit` commits right away with the default message.","Editing the same line differently causes a conflict. Below `<<<<<<< HEAD` is the current branch (ours), and below `=======` the incoming branch (theirs)."]}],covers:{"git-branch-01":[`branch`],"git-branch-02":[`branch`,`carry`,`merge`],"git-branch-03":[`branch`,`merge`],"git-branch-04":[`conflict`],"git-branch-05":[`carry`],"git-branch-06":[`merge`,`merge-commit`],"git-branch-07":[`branch`],"git-branch-08":[`branch`,`carry`],"git-branch-09":[`merge-commit`,`conflict`],"git-branch-11":[`merge-commit`,`merge`],"git-branch-12":[`branch`],"git-branch-13":[`branch`,`carry`],"git-branch-14":[`branch`,`carry`],"git-branch-15":[`branch`,`carry`,`merge`],"git-branch-16":[`branch`,`carry`],"git-branch-17":[`merge`,`merge-commit`],"git-branch-18":[`branch`,`switch-error`,`carry`,`switch-refuse`],"git-branch-19":[`merge`,`merge-commit`],"git-branch-20":[`switch-refuse`,`merge`,`carry`],"git-branch-21":[`branch`,`merge`]}},{id:`theory-git-remote`,version:3,concept_id:`git-remote`,title:`Remote repositories and .gitignore`,minutes:20,level:`중급`,steps:[{type:`explain`,id:`ignore`,title:`Ignoring files with .gitignore`,body:"`.gitignore` is a file listing, one per line, the names of files Git should pretend not to see. `*` means 'any characters', so `*.tmp` matches every file whose name ends in .tmp, and `cache/`, with a trailing `/`, matches everything inside that folder. Rules apply from the moment you write them, and ignored files do not appear in `git status`. `.gitignore` itself is an ordinary new file, so it shows as ??, and you must commit it for the same rules to apply in repositories on other computers.",code:`# ~/club/  ← current directory
# └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
printf '*.tmp\\ncache/\\n' > .gitignore
mkdir cache
echo "temp" > cache/page.txt
echo "note" > draft.tmp
echo "dues" > fee.txt
git status --short`,trace:["`printf '*.tmp\\ncache/\\n' > .gitignore` → makes .gitignore with two rules (`*.tmp`, `cache/`)","`mkdir cache` → makes a new folder, cache",'`echo "temp" > cache/page.txt` → makes a file inside the cache folder','`echo "note" > draft.tmp` → makes a file ending in .tmp','`echo "dues" > fee.txt` → makes a new file that matches no rule',"`git status --short` → the cache folder and draft.tmp, which match the rules, are left out → **?? .gitignore**, **?? fee.txt**"],output:`?? .gitignore
?? fee.txt
`,mistake:"Thinking that creating `.gitignore` hides the file itself too. It is an ordinary file, so it shows as ??, and the rules are shared only when you commit it along with the rest.",in_code:"When AI tells you to put secret values in a `.env` file, check that `.gitignore` lists `.env` before the first commit. Projects AI sets up often come with folder rules like `node_modules/` or `__pycache__/` already in place."},{type:`example`,id:`theory-git-remote-ex1`,kind:`choice`,title:`Writing the rule afterwards`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/club/  ← current directory
# └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
echo "photo" > photo.bak
echo "diner" > menu.md
echo "*.bak" > .gitignore
git status --short`,choices:[`?? .gitignore
?? menu.md`,`?? .gitignore
?? menu.md
?? photo.bak`,`?? menu.md`,`(no output)`],answer:`?? .gitignore
?? menu.md`,feedback:{"?? .gitignore\n?? menu.md\n?? photo.bak":`Did you think .gitignore does not apply to files made before the rule was written?`,"?? menu.md":`Did you think the .gitignore file itself is ignored too?`,"(no output)":`Did you think the *.bak rule hides every new file?`},explanation:`Rules in .gitignore apply from the moment they are written, so photo.bak, made earlier, also drops out of status. .gitignore itself and menu.md, which matches no rule, show as new files.`,card:`ignore`,output:`?? .gitignore
?? menu.md
`},{type:`explain`,id:`ignore-dir`,title:`A name without a trailing / matches folders too`,body:"A name written in `.gitignore` without `/` (`photo`) matches a file with that name and also a folder with the same name. When it matches a folder, everything inside is ignored along with it. `photo/`, with a trailing `/`, matches only folders, so a file named photo is not ignored. In both cases the whole name must match, so a file with a different name, like photos.txt, does not match.",code:`# ~/club/  ← current directory
# └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
echo "photo" > .gitignore
mkdir photo
echo "group" > photo/team.txt
echo "note" > photos.txt
git status --short`,compare:`exact`,trace:['`echo "photo" > .gitignore` → writes the single rule photo, without a trailing `/`',"`mkdir photo` → makes a folder named photo",'`echo "group" > photo/team.txt` → makes a file inside that folder','`echo "note" > photos.txt` → makes a new file named photos.txt',"`git status --short` → the photo folder is left out along with the file inside, and photos.txt, with a different name, stays → **?? .gitignore**, **?? photos.txt**"],output:`?? .gitignore
?? photos.txt
`,mistake:"Thinking a name without `/` matches only files. A folder with the same name is ignored entirely too, so if you need to commit that folder, you have to fix the rule.",in_code:"`.gitignore` files that AI makes often list folder names without `/`, like `node_modules` and `dist`. Both are rules that ignore the whole folder with that name."},{type:`example`,id:`theory-git-remote-ex6`,kind:`choice`,title:`A file with a name like the folder's`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/club/  ← current directory
# └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
mkdir logs
echo "attendance" > logs/day.txt
echo "meeting" > logs.md
echo "logs" > .gitignore
git status --short`,compare:`exact`,choices:[`?? logs.md`,`?? .gitignore
?? logs.md`,`?? .gitignore
?? logs.md
?? logs/`,`?? .gitignore`],answer:`?? .gitignore
?? logs.md`,feedback:{"?? .gitignore\n?? logs.md\n?? logs/":`Did you think a rule without a trailing / does not match a folder with the same name?`,"?? .gitignore":`Did you think every file whose name starts with the rule's name is ignored too?`,"?? logs.md":`Did you think the .gitignore file itself is ignored too?`},explanation:`The logs rule, even without a trailing /, matches the folder logs with the same name, so day.txt inside also drops out of status. logs.md, with a different name, and .gitignore itself show as new files.`,card:`ignore-dir`,output:`?? .gitignore
?? logs.md
`},{type:`explain`,id:`untrack`,title:`Files already tracked are not ignored`,body:"`.gitignore` only affects new files that are not tracked yet. A file already committed keeps being tracked even if you list its name, and edits to it show as M. To take that file out of Git's management only, use `git rm --cached file` and commit. Then the file on your computer stays, and from then on .gitignore applies to it. `git rm file` without `--cached` deletes the file on your computer too.",code:`# ~/club/  ← current directory
# ├── members.txt
# └── token.txt
# token.txt contents:
#   TOKEN=abc
# Current directory is a git repository.
# Committed above files as "Start roster"
echo "token.txt" > .gitignore
echo "TOKEN=xyz" > token.txt
git status --short
git rm --cached token.txt
git status --short
ls`,trace:['`echo "token.txt" > .gitignore` → writes a rule to ignore token.txt','`echo "TOKEN=xyz" > token.txt` → edits token.txt, which is already committed',"`git status --short` → it is a tracked file, so even with the rule it shows **M** in the second column","`git rm --cached token.txt` → takes token.txt out of management in the next commit → **rm 'token.txt'**","`git status --short` → the **D** (deleted) in the first column means it leaves Git's records in the next commit","`ls` → the file on your computer is still there → **members.txt  token.txt**"],output:` M token.txt
?? .gitignore
rm 'token.txt'
D  token.txt
?? .gitignore
members.txt  token.txt
`,mistake:"Thinking that just listing a file in `.gitignore` also ignores a file you already committed. A tracked file is ignored only after you take it out with `git rm --cached` and commit.",in_code:"A secret value you already committed stays in the history of old commits even after `git rm --cached`. If you pushed a real key, AI will also tell you it is safer to replace the key with a new one."},{type:`example`,id:`theory-git-remote-ex2`,kind:`choice`,title:`After taking it off the managed list`,prompt:`Pick the output of the last line when these commands run in order.`,code:`# ~/club/  ← current directory
# ├── key.txt
# └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
echo "key.txt" > .gitignore
git rm --cached key.txt
git add .gitignore
git commit -m "Remove key"
git ls-files; ls`,capture:`last`,output:`.gitignore
members.txt
key.txt  members.txt
`,choices:[`members.txt
key.txt  members.txt`,`.gitignore
members.txt
key.txt  members.txt`,`.gitignore
members.txt
members.txt`,`.gitignore
key.txt
members.txt
key.txt  members.txt`],answer:`.gitignore
members.txt
key.txt  members.txt`,feedback:{".gitignore\nmembers.txt\nmembers.txt":`Did you think the file on your computer gets deleted even with --cached?`,".gitignore\nkey.txt\nmembers.txt\nkey.txt  members.txt":`Did you think git rm --cached does not take the file off the managed list?`,"members.txt\nkey.txt  members.txt":`Did you think a committed .gitignore does not join the managed list?`},explanation:`git rm --cached takes key.txt off the managed list, and .gitignore is committed along with it, so ls-files shows only .gitignore and members.txt. key.txt on your computer is still there, so ls shows it.`,card:`untrack`},{type:`explain`,id:`clone`,title:`clone copies the whole thing, history included`,body:"`git clone source new_folder` copies a repository whole into a new folder. All the commit history comes along with the files, and the copy remembers the source's location as origin (the default name for a remote repository). `git remote` shows the names of remembered remote repositories, and `git remote -v` shows names and addresses. In practice you clone the address of a server like GitHub, but here, with no network, a folder on your own computer serves as the source. `cd folder` moves the current directory to that folder, and `cd ~` goes to your home folder.",code:`# ~/
# └── club/  ← current directory
#     └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
cd ~
git clone club laptop
cd laptop
git log --format=%s
git remote -v`,trace:["The picture under `# ~/` → the club folder in your home folder is a repository, and you start there","`cd ~` → moves to the home folder","`git clone club laptop` → copies club into a new folder called laptop → **Cloning into 'laptop'...**, **done.**","`cd laptop` → goes into the copy","`git log --format=%s` → the source's history came along too → **Start roster**","`git remote -v` → it remembers the source under the name **origin**. The address /home/mina/club appears once for fetching (fetch) and once for pushing (push)"],output:`Cloning into 'laptop'...
done.
Start roster
origin	/home/mina/club (fetch)
origin	/home/mina/club (push)
`,mistake:"Thinking clone copies only files. The whole commit history comes along, so `git log` in the copy shows old commits too.",in_code:'When AI says "clone the repository" and gives you `git clone` with a GitHub address, that server\'s repository is copied into a new folder. Inside the folder you get, `git log` and `git remote -v` show the history and the source address.'},{type:`example`,id:`theory-git-remote-ex3`,kind:`choice`,title:`The source the copy remembers`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/
# └── club/  ← current directory
#     └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
cd ~
git clone club backup
cd backup
git remote`,capture:`last`,choices:[`backup`,`(no output)`,`origin`,`club`],answer:`origin`,feedback:{club:`Did you think the remote repository's name follows the source folder's name?`,backup:`Did you think the remote repository's name is the copy's folder name?`,"(no output)":`Did you think a copied repository does not remember its source?`},explanation:`git clone remembers the source it copied under the default name origin. Whether the folders are named club or backup, the remote repository's name is origin.`,card:`clone`,output:`origin
`},{type:`explain`,id:`push`,title:`Uploading to a server with push`,body:"A server repository shared by several computers or people is called a remote repository, and the server holds a bare repository with only the history and no working folder. Here, `git clone --bare . ~/hub.git` copies only the history of the current repository (`.`) to play the server. `git remote add origin address` registers that repository as origin, and `git push -u origin main` uploads main and sets main to track origin/main (the server's main as your repository remembers it) from now on. The first line of `git status -sb` is the difference between your branch and the server branch, and `[ahead 1]` means you have 1 commit not uploaded yet.",code:`# ~/
# └── club/  ← current directory
#     └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
git clone --bare . ~/hub.git
git remote add origin ~/hub.git
git push -u origin main
echo "Emma" >> members.txt
git commit -am "Emma joins"
git status -sb; git push`,capture:`last`,trace:["`git clone --bare . ~/hub.git` → copies only the current repository's history to hub.git in the home folder to play the server","`git remote add origin ~/hub.git` → registers hub.git under the name origin","`git push -u origin main` → uploads main and sets it to track origin/main. The history is already the same, so there are no commits to upload",'`echo "Emma" >> members.txt` → adds a line to the roster','`git commit -am "Emma joins"` → a commit appears only in your repository (the result shows only the last line\'s output)',"`git status -sb; git push` → before uploading it is **## main...origin/main [ahead 1]**, and when push uploads the commit you get **To /home/mina/hub.git** and a `main -> main` line. The two hashes before it differ between computers"],output:`## main...origin/main [ahead 1]
To /home/mina/hub.git
   e7769b6..7fd647c  main -> main
`,mistake:`Thinking that committing also uploads to the server. Commits pile up only in your repository; you have to push to upload them to the server.`,in_code:'AI often gives you `git remote add origin address` and then `git push -u origin main` to "connect a remote repository". If your branch is named master, you get the error `src refspec main does not match any`, so check the name with `git branch` first. You need `-u` only the first time; after that, plain `git push` uploads to the same place.'},{type:`example`,id:`theory-git-remote-ex4`,kind:`choice`,title:`The mark before uploading`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/
# └── club/  ← current directory
#     └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
git clone --bare . ~/hub.git
git remote add origin ~/hub.git
git push -u origin main
echo "Liam" >> members.txt
git commit -am "Liam joins"
echo "Ava" >> members.txt
git commit -am "Ava joins"
git status -sb`,capture:`last`,choices:[`## main...origin/main`,`## main...origin/main [ahead 1]`,`## main...origin/main [ahead 2]`,`## main...origin/main [behind 2]`],answer:`## main...origin/main [ahead 2]`,feedback:{"## main...origin/main [behind 2]":`Did you swap the meanings of ahead and behind?`,"## main...origin/main":`Did you think committing alone uploads to the server and removes the difference?`,"## main...origin/main [ahead 1]":`Did you think that after several commits, only the last one needs uploading?`},explanation:`After push -u, you made two more commits and have not uploaded them yet. So your main is 2 commits ahead of origin/main, shown as [ahead 2].`,card:`push`,output:`## main...origin/main [ahead 2]
`},{type:`explain`,id:`upstream`,title:`Pushing without -u sets no tracking`,body:"Pushing without `-u`, as in `git push origin main`, still uploads to the server, but it does not set your main to track origin/main. So the first line of `git status -sb` shows no comparison like `...origin/main` and ahead, and with default settings, plain `git push` without names does not know where to upload and stops with an error. Once you set it with `-u`, the comparison shows, and the moment a push is accepted, your repository's origin/main also moves to that commit, so ahead disappears right away (no separate fetch needed).",code:`# ~/
# └── club/  ← current directory
#     └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
git clone --bare . ~/hub.git
git remote add origin ~/hub.git
git push origin main
echo "Noah" >> members.txt
git commit -am "Noah joins"
git status -sb`,capture:`last`,trace:["`git clone --bare . ~/hub.git` → copies only the current repository's history to hub.git to play the server","`git remote add origin ~/hub.git` → registers hub.git as origin","`git push origin main` → uploads main without `-u`. The history matches the server, so there are no commits to upload, and no server branch to track is set",'`echo "Noah" >> members.txt` → adds a line to the roster','`git commit -am "Noah joins"` → creates a commit not uploaded yet (the result shows only the last line\'s output)',"`git status -sb` → no tracked server branch, so no comparison → **## main**. Had you pushed with `-u`, it would show `## main...origin/main [ahead 1]`"],output:`## main
`,mistake:"Pushing once without `-u` and then using plain `git push`. No tracked branch is set, so nothing uploads and it stops with an error; push the first time with `git push -u origin main`.",in_code:"If `[ahead N]` still shows in `git status -sb` after pushing, the push was not actually accepted. When a push succeeds, the first line changes to `## main...origin/main`."},{type:`example`,id:`theory-git-remote-ex7`,kind:`choice`,title:`The mark after uploading`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/
# └── club/  ← current directory
#     └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
git clone --bare . ~/hub.git
git remote add origin ~/hub.git
git push -u origin main
echo "Mia" >> members.txt
git commit -am "Mia joins"
git push
git status -sb`,capture:`last`,choices:[`## main`,`## main...origin/main`,`## main...origin/main [ahead 1]`,`## main...origin/main [behind 1]`],answer:`## main...origin/main`,feedback:{"## main...origin/main [ahead 1]":`Did you think origin/main stays put after a push until you fetch?`,"## main...origin/main [behind 1]":`Did you think the commit you uploaded puts your repository behind the server?`,"## main":`Did you think plain git push without names undoes the server branch you were tracking?`},explanation:`-u set main to track origin/main, so plain git push uploads to the server. Once the push is accepted, your repository's origin/main also moves to Mia joins, so only ## main...origin/main appears, with no ahead.`,card:`upstream`,output:`## main...origin/main
`},{type:`explain`,id:`fetch`,title:`fetch only downloads`,body:"`git fetch` downloads new commits from the remote repository and moves only origin/main forward, leaving your main branch and working folder as they are. `git status -sb` compares with the origin/main you last fetched, so even when the server gets new commits, no difference shows until you fetch. After fetching you see `[behind 1]` (1 commit behind the server), and with new commits on both sides you see both, as in `[ahead 1, behind 1]`. To get the files too, you also need `git pull` (fetch and combine in one go) or `git merge origin/main`.",code:`# ~/
# └── club/  ← current directory
#     └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
git clone ~/club ~/laptop
echo "President: Leo" >> members.txt
git commit -am "Pick president"
cd ~/laptop
git status -sb; git fetch
git status -sb`,trace:["`git clone ~/club ~/laptop` → copies the current repository to laptop. This time club plays the source (server) → **Cloning into '/home/mina/laptop'...**",'`echo "President: Leo" >> members.txt` → edits the roster in the source','`git commit -am "Pick president"` → a new commit appears in the source. laptop does not know yet',"`cd ~/laptop` → moves to the copy","`git status -sb; git fetch` → before fetching, it does not know about the server's new commit, so it reports no difference → **## main...origin/main**. Then fetch downloads the new commit and moves origin/main → a `main -> origin/main` line under **From /home/mina/club** (the hashes differ between computers)","`git status -sb` → your main is unchanged, so now → **## main...origin/main [behind 1]**"],output:`Cloning into '/home/mina/laptop'...
done.
[main 0de506b] Pick president
 1 file changed, 1 insertion(+)
## main...origin/main
From /home/mina/club
   e7769b6..0de506b  main       -> origin/main
## main...origin/main [behind 1]
`,mistake:`Thinking fetch changes the files too. fetch only downloads the server's history; the files in the working folder change only with pull or merge.`,in_code:"AI recommends `git fetch` before working because it lets you see the difference from the server without touching any files. behind means there are commits to receive, and ahead means there are commits you have not uploaded yet."},{type:`explain`,id:`sync`,title:`Combining a forked history and uploading`,body:"If the server has commits you have not received, `git push` is refused with `! [rejected] … (fetch first)`. That is because a push is accepted only when your commits can be attached to the end of the server's history. Then use `git pull --rebase` to receive the server's commits and restack your commits on top, or `git pull --no-rebase` to combine them with a merge commit, and push after that. With uncommitted edits, `pull --rebase` will not start, so commit first. `git pull` with no method set stops on a forked history, saying `Need to specify how to reconcile divergent branches`.",code:`# ~/
# └── club/  ← current directory
#     ├── fee.txt
#     └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
git clone ~/club ~/laptop
echo "President: Leo" >> members.txt
git commit -am "Pick president"
cd ~/laptop
echo "dues 50" >> fee.txt
git commit -am "Record dues"
git pull --rebase
git log --format=%s`,capture:`last`,trace:["`git clone ~/club ~/laptop` → copies club to laptop. club plays the server",'`echo "President: Leo" >> members.txt` → edits the roster in club','`git commit -am "Pick president"` → a new commit appears on the server side',"`cd ~/laptop` → moves to your copy",'`echo "dues 50" >> fee.txt` → in laptop, edits the dues file instead','`git commit -am "Record dues"` → your side gets a new commit too, so the two histories fork. You have not fetched yet, so `git status -sb` shows only `[ahead 1]`, and after a fetch it becomes `[ahead 1, behind 1]`',"`git pull --rebase` → pull also fetches, receiving the server's Pick president, and restacks your Record dues on top of it (the result shows only the last command's output)","`git log --format=%s` → a history in one straight line → **Record dues**, **Pick president**, **Start roster**. Your commit now follows the end of the server's history, so with a real server (a bare repository) the push would now be accepted. A repository with a working folder, like club, refuses pushes to the branch it currently has checked out"],output:`Record dues
Pick president
Start roster
`,mistake:"Using `git push --force` because the push was refused. It overwrites the server's history with yours, so other people's commits that you never received vanish from the server.",in_code:"If AI told you only `git pull` and it stopped because of a forked history, choose `--rebase` or `--no-rebase` and run it again. `git reset --hard origin/main` after `git fetch` matches the server's history but deletes your commits not uploaded yet, so be careful."},{type:`example`,id:`theory-git-remote-ex5`,kind:`choice`,title:`Combining with a merge`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/
# └── club/  ← current directory
#     ├── fee.txt
#     └── members.txt
# Current directory is a git repository.
# Committed above files as "Start roster"
git clone ~/club ~/laptop
echo "Treasurer: Emma" >> members.txt
git commit -am "Pick treasurer"
cd ~/laptop
echo "snacks 30" >> fee.txt
git commit -am "Snack money"
git pull --no-rebase --no-edit
git log --format=%s -1`,capture:`last`,choices:[`Merge branch 'main' of /home/mina/club`,`Snack money`,`Pick treasurer`],answer:`Merge branch 'main' of /home/mina/club`,feedback:{"Snack money":`Did you think --no-rebase, like --rebase, restacks your commit on top?`,"Pick treasurer":`Did you think pull throws away your commit and matches the server's last commit?`},explanation:`--no-rebase combines the server's Pick treasurer and your Snack money with a merge commit. So the top commit is a merge message containing the source address, and with a real server, the server's address would go there.`,card:`sync`,output:`Merge branch 'main' of /home/mina/club
`},{type:`summary`,points:["New files matching the names and patterns (`*.tmp`, `cache/`) in `.gitignore` do not appear in status. A name without `/` also matches a folder with the same name, and `.gitignore` itself gets committed.","Files already tracked are not ignored by .gitignore. Take them out of management only with `git rm --cached file` and commit.","`git clone` copies the files and history whole and remembers the source as origin.","`git push` uploads your commits to the server. In `git status -sb`, ahead counts your commits not uploaded and behind counts server commits not received.","Push without `-u` and there is no tracked server branch, so `git status -sb` shows no comparison. Set it with `-u` and ahead disappears the moment a push is accepted.","`git fetch` downloads only the server's history and moves origin/main; get the files with pull or merge.","When histories fork, push is refused. Combine with `git pull --rebase` or `--no-rebase` and then upload, and do not use `--force`, which deletes other people's commits."]}],covers:{"git-remote-01":[`ignore`],"git-remote-02":[`clone`],"git-remote-03":[`untrack`],"git-remote-04":[`push`,`sync`],"git-remote-05":[`push`,`fetch`],"git-remote-06":[`fetch`,`sync`],"git-remote-07":[`push`,`fetch`],"git-remote-08":[`fetch`,`push`],"git-remote-09":[`ignore`],"git-remote-10":[`ignore`,`clone`],"git-remote-11":[`ignore`,`untrack`],"git-remote-12":[`ignore`,`untrack`],"git-remote-13":[`clone`,`push`,`fetch`],"git-remote-14":[`untrack`,`ignore`],"git-remote-15":[`push`,`fetch`,`sync`],"git-remote-16":[`clone`,`sync`],"git-remote-17":[`ignore`,`ignore-dir`],"git-remote-18":[`clone`,`push`,`upstream`],"git-remote-19":[`upstream`,`push`,`fetch`,`sync`],"git-remote-20":[`clone`]}},{id:`theory-git-stash`,version:3,concept_id:`git-stash`,title:`Setting work aside for a moment (stash)`,minutes:17,level:`중급`,steps:[{type:`explain`,id:`stash`,title:`Putting edits away with stash`,body:"`git stash` puts edits you have not committed yet into a separate storage box inside Git and returns the working folder to the last commit. The stashed edits are not gone, so you take them back out with `git stash pop`. Use it when it is too early to commit what you are doing but you need to switch branches or handle something urgent first. Edits you put on the stage with add are stashed too.",code:`# ~/essay/  ← current directory
# └── intro.txt
# intro.txt contents:
#   Intro draft
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "Example paragraph" >> intro.txt
git stash
git status --short
git stash pop
cat intro.txt`,trace:['`echo "Example paragraph" >> intro.txt` → makes an edit that is not committed',"`git stash` → puts the edit in the storage box → **Saved working directory and index state WIP on main: … Start essay**. WIP means work in progress, and what follows is the commit where you stashed it (the hash differs between computers)","`git status --short` → the working folder matches the last commit, so nothing is printed","`git stash pop` → takes the stashed edit back out, shows the same guidance as `git status` (**modified: intro.txt**), then shows a **Dropped …** line saying the entry was removed from the storage box (the number in parentheses differs between computers)","`cat intro.txt` → the edit is back → **Intro draft**, **Example paragraph**"],output:`Saved working directory and index state WIP on main: 1563a59 Start essay
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   intro.txt

no changes added to commit (use "git add" and/or "git commit -a")
Dropped refs/stash@{0} (b58eaed5b87ef16b550267babfff232fca8ceb3c)
Intro draft
Example paragraph
`,mistake:`Thinking stash cancels your edits. The edits sit in the storage box, so you can get them back with pop any time. On the other hand, if you forget to take them out, the edits stay only in the storage box.`,in_code:'When AI says "stash first", it means put your edits aside for a moment. Taking them back out with `git stash pop` after the urgent work is done is part of the same routine.'},{type:`example`,id:`theory-git-stash-ex1`,kind:`choice`,title:`Stashing an edit you added`,prompt:`Pick the output of the last line when these commands run in order.`,code:`# ~/essay/  ← current directory
# └── intro.txt
# intro.txt contents:
#   Intro draft
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "Quote" >> intro.txt
git add intro.txt
git stash
git status --short; cat intro.txt`,capture:`last`,choices:[`?? intro.txt
Intro draft`,`Intro draft
Quote`,`Intro draft`,`M  intro.txt
Intro draft
Quote`],answer:`Intro draft`,feedback:{"M  intro.txt\nIntro draft\nQuote":`Did you think stash does not take edits you put on the stage with add?`,"?? intro.txt\nIntro draft":`Did you think the file becomes untracked after stash?`,"Intro draft\nQuote":`Did you think stash only empties the stage and leaves the file in the working folder alone?`},explanation:`git stash takes edits on the stage too and returns the working folder to the last commit. So status shows nothing, and intro.txt is the single line Intro draft.`,card:`stash`,output:`Intro draft
`},{type:`explain`,id:`untracked`,title:`New files stay where they are`,body:"`git stash` without options stashes only edits to files Git already tracks (including ones on the stage). A new file you never added stays put and shows as ??, and if the only thing to stash is a new file, it tells you `No local changes to save` (nothing to stash). To stash new files too, use `git stash -u` (include untracked). When you take them out, the stashed new files come back too.",code:`# ~/essay/  ← current directory
# └── intro.txt
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "References" > refs.txt
git stash
git stash -u
ls`,trace:['`echo "References" > refs.txt` → only makes a new file and does not edit any tracked file',"`git stash` → tells you there is nothing to stash → **No local changes to save**. stash without options does not take new files","`git stash -u` → stashes the new file too → **Saved working directory and index state WIP on main: … Start essay** (the hash differs between computers)","`ls` → refs.txt went into the storage box too, so only → **intro.txt** is left"],output:`No local changes to save
Saved working directory and index state WIP on main: f876c97 Start essay
intro.txt
`,mistake:"Thinking stash failed because a new file is still there afterwards. New files are not stashed by default, so add `-u`.",in_code:`If you were surprised that a new file AI made was still there after stash, this is why. That new file stays in the working folder and follows you even when you switch branches.`},{type:`example`,id:`theory-git-stash-ex2`,kind:`choice`,title:`The folder after stashing with -u`,prompt:`Pick the output of the last line when these commands run in order.`,code:`# ~/essay/  ← current directory
# └── intro.txt
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "Quote" >> intro.txt
echo "Outline" > outline.txt
git stash -u
git status --short; ls`,capture:`last`,output:`intro.txt
`,choices:[`intro.txt`,`?? outline.txt
intro.txt  outline.txt`,` M intro.txt
intro.txt`,`outline.txt`],answer:`intro.txt`,feedback:{"?? outline.txt\nintro.txt  outline.txt":`Did you think new files are not stashed even with -u?`," M intro.txt\nintro.txt":`Did you think -u stashes only new files and leaves edited files behind?`,"outline.txt":`Did you think stash clears tracked files out of the folder too?`},explanation:`-u stashes the edit to the tracked file and the new file outline.txt together. So status shows nothing, and only the committed intro.txt is left in the folder.`,card:`untracked`},{type:`explain`,id:`list-drop`,title:`The storage box list and ways to take things out`,body:'`git stash list` shows the entries in the storage box, newest first, and the top one, `stash@{0}`, is the one stashed most recently. If you stash with a note, as in `git stash push -m "note"`, it is easy to recognize in the list. There are three ways to handle an entry. `pop` takes the edits out to the working folder and removes the entry from the list, `apply` takes them out but keeps the entry in the list, and `drop` removes the entry without taking anything out. The storage box stays as it is even when you switch branches or commit.',code:`# ~/essay/  ← current directory
# └── intro.txt
# intro.txt contents:
#   Intro draft
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "Example paragraph" >> intro.txt
git stash push -m "writing example"
git stash list
git stash drop
git stash list
cat intro.txt`,trace:['`echo "Example paragraph" >> intro.txt` → makes an edit','`git stash push -m "writing example"` → stashes it with a note → **Saved working directory and index state On main: writing example**',"`git stash list` → the stashed entry → **stash@{0}: On main: writing example**","`git stash drop` → removes it without taking it out → **Dropped refs/stash@{0} (…)** (the number in parentheses differs between computers)","`git stash list` → the list is empty, so nothing is printed","`cat intro.txt` → Example paragraph did not come back → **Intro draft**"],output:`Saved working directory and index state On main: writing example
stash@{0}: On main: writing example
Dropped refs/stash@{0} (2932e36e21fe85e1f11b1fe41e4cbabd9976cdf6)
Intro draft
`,mistake:"Thinking drop takes things out. drop removes the stashed edits from the list without bringing them to the working folder, so they are hard to recover unless you run `git stash apply number` with the number in parentheses on the `Dropped` line.",in_code:"If a command AI gave you contains `git stash drop` or `git stash clear` (remove everything), it deletes stashed edits, so always check before running it. To take things out, use `pop` or `apply`."},{type:`example`,id:`theory-git-stash-ex3`,kind:`choice`,title:`Dropping after apply`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/essay/  ← current directory
# └── intro.txt
# intro.txt contents:
#   Intro draft
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "Quote" >> intro.txt
git stash push -m "quote"
git stash apply
git stash drop
cat intro.txt`,capture:`last`,choices:[`Intro draft
Quote
Quote`,`Intro draft
Quote`,`Intro draft`],answer:`Intro draft
Quote`,feedback:{"Intro draft":`Did you think drop also deletes the edits that apply brought back?`,"Intro draft\nQuote\nQuote":`Did you think apply and drop each bring the edit back once, adding it twice?`},explanation:`apply brings the edit back to the working folder and keeps the entry in the list. The drop that follows removes only the entry from the list, so the Quote that already came back stays.`,card:`list-drop`,output:`Intro draft
Quote
`},{type:`explain`,id:`pop-index`,title:`Taking out returns edits to before add`,body:"`git stash` stashes added edits too, but when you take them out with `pop` or `apply` without `--index`, edits to tracked files come back as before add (M in the second column). Only new files you first put on the stage with add come back still on the stage (A), so they do not lose tracking. To restore the stage exactly as it was before stashing, use `git stash pop --index` (or `apply --index`). Then added edits come back as M in the first column.",code:`# ~/essay/  ← current directory
# └── intro.txt
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "Example paragraph" >> intro.txt
echo "notes" > refs.txt
git add .
git stash
git stash pop
git status --short`,capture:`last`,compare:`exact`,trace:['`echo "Example paragraph" >> intro.txt` → edits a tracked file','`echo "notes" > refs.txt` → makes a new file',"`git add .` → puts both files on the stage. The state now is **M  intro.txt**, **A  refs.txt**","`git stash` → stashes both staged edits together","`git stash pop` → takes the edits out. Without `--index`, the stage is not restored (the result shows only the last line's output)","`git status --short` → intro.txt shows **M** in the second column as before add, and the new file refs.txt stays on the stage with **A** in the first column"],output:` M intro.txt
A  refs.txt
`,mistake:"Thinking taking things out restores the added state too, and running `git commit` right away. The edit to intro.txt is back to before add, so it is left out of the commit; add it again, or take things out with `--index` from the start.",in_code:"If you stashed as AI suggested and want to commit after taking things out, check the first column again with `git status --short` first. To keep the added state, use `git stash pop --index`."},{type:`example`,id:`theory-git-stash-ex5`,kind:`choice`,title:`Taking out with --index`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/essay/  ← current directory
# ├── intro.txt
# └── outro.txt
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "Quote" >> intro.txt
git add intro.txt
echo "Closing" >> outro.txt
git stash
git stash pop --index
git diff --staged --name-only`,capture:`last`,choices:[`intro.txt
outro.txt`,`outro.txt`,`intro.txt`,`(no output)`],answer:`intro.txt`,feedback:{"(no output)":`Did you think all edits come back as before add even with --index?`,"intro.txt\noutro.txt":`Did you think --index puts every edit it takes out on the stage?`,"outro.txt":`Did you think --index puts the edits you did not add on the stage?`},explanation:`--index restores the stage as it was before stashing, so only intro.txt, which you added, goes back on the stage. The edit to outro.txt, which you did not add, comes back only to the working folder, so git diff --staged shows only intro.txt.`,card:`pop-index`,output:`intro.txt
`},{type:`explain`,id:`switch-stash`,title:`Stashing before switching branches`,body:"If uncommitted edits overlap with the contents of the branch you are moving to, Git refuses `git switch`, saying you could lose edits. Stashing the edits with `git stash` then cleans the working folder so you can switch. After finishing the urgent work and coming back to the original branch, run `git stash pop` so the edits return to where they belong. If you pop on a different branch, it can conflict with that branch's files.",code:`# ~/essay/  ← current directory
# └── intro.txt
# Current directory is a git repository.
# Committed above files as "Start essay"
git switch -c typo
echo "Intro fixed" > intro.txt
git commit -am "Fix typo"
echo "Extra sentence" >> intro.txt
git switch main
git stash; git switch main`,trace:["`git switch -c typo` → makes a typo branch and moves to it",'`echo "Intro fixed" > intro.txt` → edits the file','`git commit -am "Fix typo"` → commits only on typo (the hash differs between computers)','`echo "Extra sentence" >> intro.txt` → adds an uncommitted edit',"`git switch main` → main's intro.txt has different contents and could overwrite the edit, so it refuses → **error: Your local changes to the following files would be overwritten by checkout:**, guidance to commit or stash, **Aborting**","`git stash; git switch main` → after stashing the edit → **Saved … WIP on typo: … Fix typo**, and this time **Switched to branch 'main'**"],output:`Switched to a new branch 'typo'
[typo 12e1fff] Fix typo
 1 file changed, 1 insertion(+)
error: Your local changes to the following files would be overwritten by checkout:
	intro.txt
Please commit your changes or stash them before you switch branches.
Aborting
Saved working directory and index state WIP on typo: 12e1fff Fix typo
Switched to branch 'main'
`,mistake:"Running `git stash pop` right on main after finishing the urgent work. The stashed edits were made on top of typo's contents, so they can conflict with main's files. Go back to typo before taking them out.",in_code:"When slipping in an urgent fix, the flow AI suggests is usually: stash → work and commit on another branch → come back to the original branch and `git stash pop`."},{type:`example`,id:`theory-git-stash-ex4`,kind:`choice`,title:`The list seen from another branch`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/essay/  ← current directory
# └── intro.txt
# Current directory is a git repository.
# Committed above files as "Start essay"
git switch -c typo
echo "Extra sentence" >> intro.txt
git stash push -m "extra"
git switch main
git stash list`,capture:`last`,choices:[`stash@{0}: On typo: extra`,`stash@{0}: On main: extra`,`(no output)`],answer:`stash@{0}: On typo: extra`,feedback:{"stash@{0}: On main: extra":`Did you think the branch name in the list changes to the branch you are on now?`,"(no output)":`Did you think stashed entries disappear from the list once you leave that branch?`},explanation:`There is no separate storage box per branch, so main shows the same list. The entry keeps On typo, recording that it was stashed on typo.`,card:`list-drop`,output:`stash@{0}: On typo: extra
`},{type:`explain`,id:`pop-conflict`,title:`A conflicting pop keeps the entry`,body:"If the same spot was changed by a commit after you stashed, `git stash pop` causes a conflict, and the file gets the conflict markers you saw in Lesson 5. The upper part, `Updated upstream`, is the current commit's contents, and the lower part, `Stashed changes`, is the edit you stashed. On a conflict, the entry is not removed from the storage box so you do not lose the edits; fix the file to resolve it, then remove the entry yourself with `git stash drop` (if you took it out by number, use that number, as in `git stash drop 1`). You can also pick entries by their number in the list. `git stash drop 1` removes stash@{1} on the second line and `git stash pop 1` takes that entry out, and when an entry leaves, the numbers of the entries below it each move up by one.",code:`# ~/essay/  ← current directory
# └── intro.txt
# intro.txt contents:
#   Intro draft
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "Example paragraph" >> intro.txt
git stash push -m "example"
echo "Conclusion" >> intro.txt
git commit -am "Add conclusion"
git stash pop
git stash list; cat intro.txt`,capture:`last`,trace:['`echo "Example paragraph" >> intro.txt` → adds a line below Intro draft','`git stash push -m "example"` → stashes that edit with a note. The file goes back to the single line Intro draft','`echo "Conclusion" >> intro.txt` → adds a different line in the same spot (right below Intro draft)','`git commit -am "Add conclusion"` → commits that line',"`git stash pop` → the stashed line and the committed line collide in the same spot, giving **CONFLICT (content)**, and it tells you the entry is kept rather than removed (the result shows only the last line's output)","`git stash list; cat intro.txt` → the entry is still there → **stash@{0}: On main: example**. The upper part of the file (Updated upstream) is the committed **Conclusion**, and the lower part (Stashed changes) is the stashed **Example paragraph**"],output:`stash@{0}: On main: example
Intro draft
<<<<<<< Updated upstream
Conclusion
=======
Example paragraph
>>>>>>> Stashed changes
`,mistake:"Assuming a conflicting pop also removed the entry and leaving it. The entry is still there, so unless you remove it with `git stash drop` after resolving, the next `git stash pop` takes out the same edits again.",in_code:"If the `git stash pop` you ran after the urgent work conflicted, clean up the markers, mark it resolved with `git add file`, then remove the entry with `git stash drop`. If you stashed several, look at the numbers in `git stash list` and pick one, as in `git stash pop 1`."},{type:`example`,id:`theory-git-stash-ex6`,kind:`choice`,title:`Picking by number`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/essay/  ← current directory
# ├── intro.txt
# └── outro.txt
# Current directory is a git repository.
# Committed above files as "Start essay"
echo "Quote" >> intro.txt
git stash push -m "quote"
echo "Closing" >> outro.txt
git stash push -m "closing"
echo "Conclusion" >> intro.txt
git commit -am "Add conclusion"
git stash pop 1
git stash list`,capture:`last`,choices:[`stash@{0}: On main: closing
stash@{1}: On main: quote`,`stash@{0}: On main: closing`,`stash@{0}: On main: quote`,`stash@{0}: On main: quote
stash@{1}: On main: closing`],answer:`stash@{0}: On main: closing
stash@{1}: On main: quote`,feedback:{"stash@{0}: On main: closing":`Did you think a conflicting pop also removes the entry it took out from the list?`,"stash@{0}: On main: quote":`Did you think pop 1 takes out the newest entry at the top of the list?`,"stash@{0}: On main: quote\nstash@{1}: On main: closing":`Did you think the storage box list shows the entry stashed first at the top?`},explanation:`pop 1 takes out the quote entry on the second line, but that edit is in the same spot as the committed Conclusion, so it conflicts. A conflicting pop does not remove the entry, so both entries stay in the list.`,card:`pop-conflict`,output:`stash@{0}: On main: closing
stash@{1}: On main: quote
`},{type:`summary`,points:["`git stash` puts uncommitted edits (including staged ones) in the storage box and returns the working folder to the last commit. Take them back out with `git stash pop`.","New files stay where they are. To stash them too, use `git stash -u`.","`stash@{0}` in `git stash list` is the newest entry. `pop` takes out and removes, `apply` takes out and keeps, and `drop` removes without taking out.","Take things out without `--index` and added edits come back as before add, while added new files come back as A. To restore the stage too, use `git stash pop --index`.","If edits overlap, `git switch` is refused. Stash, switch, then come back to the original branch and pop.","A conflicting pop does not remove the entry. After resolving, remove it with `git stash drop`, and you can also pick by number, as in `git stash pop 1`."]}],covers:{"git-stash-01":[`stash`],"git-stash-02":[`untracked`],"git-stash-03":[`stash`,`switch-stash`],"git-stash-04":[`stash`,`list-drop`],"git-stash-05":[`stash`,`untracked`],"git-stash-06":[`stash`,`list-drop`],"git-stash-07":[`stash`,`list-drop`],"git-stash-08":[`list-drop`,`stash`],"git-stash-09":[`untracked`,`stash`,`list-drop`],"git-stash-10":[`stash`,`list-drop`,`switch-stash`],"git-stash-11":[`stash`,`untracked`,`list-drop`],"git-stash-12":[`stash`,`list-drop`],"git-stash-13":[`untracked`,`list-drop`],"git-stash-14":[`stash`],"git-stash-15":[`stash`,`untracked`],"git-stash-16":[`stash`,`list-drop`],"git-stash-17":[`stash`,`pop-index`],"git-stash-18":[`pop-index`,`list-drop`,`stash`],"git-stash-19":[`pop-conflict`,`list-drop`,`pop-index`],"git-stash-20":[`list-drop`,`pop-index`]}},{id:`theory-git-conflict`,version:3,concept_id:`git-conflict`,title:`Reading and resolving conflicts`,minutes:17,level:`심화`,steps:[{type:`explain`,id:`markers`,title:`Reading conflict markers and the merge message`,body:"As you saw in Lesson 5, if two branches change the same line differently and you combine them, you get a conflict. Git names the conflicting file with `CONFLICT (content): Merge conflict in file` and stops the merge. In the file, the current branch's contents are written from `<<<<<<< HEAD` to `=======`, and the incoming branch's contents from `=======` to `>>>>>>> branch_name`. HEAD is always the current branch where you ran merge, so if you merge from a branch other than main, the upper part is that branch's contents. These markers are real contents of the file, so if you do not remove them, the program errors or they get committed along with everything else.",code:`# ~/party/  ← current directory
# └── time.txt
# time.txt contents:
#   Start: 7pm
# Current directory is a git repository.
# Committed above files as "Party plan"
git switch -c early
echo "Start: 6pm" > time.txt
git commit -am "Start early"
git switch main
echo "Start: 8pm" > time.txt
git commit -am "Start late"
git merge early; cat time.txt`,capture:`last`,trace:["`git switch -c early` → makes early and moves to it",'`echo "Start: 6pm" > time.txt` → on early, changes the start time to 6pm','`git commit -am "Start early"` → commits on early',"`git switch main` → comes back to main",'`echo "Start: 8pm" > time.txt` → on main, changes the same line to 8pm','`git commit -am "Start late"` → commits on main. Now the two branches have changed the same line differently (the result shows only the last line\'s output)',"`git merge early; cat time.txt` → **Auto-merging time.txt** (trying to merge automatically), **CONFLICT (content): Merge conflict in time.txt** (a content conflict), **Automatic merge failed; fix conflicts and then commit the result.** (fix the conflicts and then commit). The upper part of the file is **Start: 8pm** from main, which is HEAD, and the lower part is **Start: 6pm** from early"],output:`Auto-merging time.txt
CONFLICT (content): Merge conflict in time.txt
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
Start: 8pm
=======
Start: 6pm
>>>>>>> early
`,mistake:`Thinking the upper part is always main's contents. The upper part is HEAD, meaning the contents of the current branch where you ran merge.`,in_code:`If code AI changed conflicts with your code, first read which side each of the two parts is. Editors like VS Code label the upper part Current Change and the lower part Incoming Change.`},{type:`example`,id:`theory-git-conflict-ex1`,kind:`choice`,title:`Merging from a work branch`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/party/  ← current directory
# └── place.txt
# place.txt contents:
#   Place: park
# Current directory is a git repository.
# Committed above files as "Place options"
git switch -c cafe
echo "Place: cafe" > place.txt
git commit -am "Go to cafe"
git switch main
echo "Place: riverside" > place.txt
git commit -am "Go to riverside"
git switch cafe
git merge main
cat place.txt`,capture:`last`,choices:[`Place: cafe`,`Place: riverside`,`<<<<<<< HEAD
Place: cafe
=======
Place: riverside
>>>>>>> main`,`<<<<<<< HEAD
Place: riverside
=======
Place: cafe
>>>>>>> main`],answer:`<<<<<<< HEAD
Place: cafe
=======
Place: riverside
>>>>>>> main`,feedback:{"<<<<<<< HEAD\nPlace: riverside\n=======\nPlace: cafe\n>>>>>>> main":`Did you think main's contents always go on the HEAD side?`,"Place: cafe":`Did you think the current branch's contents are kept automatically on a conflict?`,"Place: riverside":`Did you think the incoming branch's contents automatically win on a conflict?`},explanation:`merge was run on cafe, so HEAD is cafe. cafe's Place: cafe goes in the upper part, and the incoming main's Place: riverside goes below =======.`,card:`markers`,output:`<<<<<<< HEAD
Place: cafe
=======
Place: riverside
>>>>>>> main
`},{type:`explain`,id:`unmerged`,title:`The state of a conflicting file: UU`,body:"A conflicting file shows as `UU` in `git status --short`. U means unmerged (not combined yet), and during a conflict the two columns refer not to the stage and the working folder but to the changes from the two branches being merged. While UU remains, the merge stays stopped and unfinished, and `git commit` is refused too. Just editing the file's contents does not make UU go away; it goes away only when you tell Git it is resolved with `git add`. `git commit -am`, which also does add, commits files that still have markers as they are, so do not use it during a conflict.",code:`# ~/party/  ← current directory
# └── time.txt
# time.txt contents:
#   Start: 7pm
# Current directory is a git repository.
# Committed above files as "Party plan"
git switch -c early
echo "Start: 6pm" > time.txt
git commit -am "Start early"
git switch main
echo "Start: 8pm" > time.txt
git commit -am "Start late"
git merge early
git status --short; git status`,capture:`last`,compare:`exact`,trace:["`git switch -c early` → makes early and moves to it",'`echo "Start: 6pm" > time.txt` → on early, changes the start time to 6pm','`git commit -am "Start early"` → commits on early',"`git switch main` → comes back to main",'`echo "Start: 8pm" > time.txt` → on main, changes the same line to 8pm','`git commit -am "Start late"` → commits on main. Now the two branches have changed the same line differently (the result shows only the last line\'s output)',"`git merge early` → the merge stops because of the conflict","`git status --short; git status` → the short form is **UU time.txt**. The long form shows **You have unmerged paths.** (there are files not combined yet), guidance to mark them with `git add` after resolving, and **both modified: time.txt** (both sides changed it), and it also tells you about `git merge --abort`, which quits the merge"],output:`UU time.txt
On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   time.txt

no changes added to commit (use "git add" and/or "git commit -a")
`,mistake:"Running `git commit` right away because you fixed the file. If UU remains, the commit is refused with `Committing is not possible because you have unmerged files`. After fixing it, run `git add file` first.",in_code:"After letting AI resolve a conflict, check both that no UU remains in `git status --short` and that the file has no `<<<<<<<` markers."},{type:`example`,id:`theory-git-conflict-ex2`,kind:`choice`,title:`A file you only edited`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/party/  ← current directory
# └── place.txt
# place.txt contents:
#   Place: park
# Current directory is a git repository.
# Committed above files as "Place options"
git switch -c cafe
echo "Place: cafe" > place.txt
git commit -am "Go to cafe"
git switch main
echo "Place: riverside" > place.txt
git commit -am "Go to riverside"
git merge cafe
echo "Place: library" > place.txt
git status --short`,capture:`last`,compare:`exact`,choices:[`M  place.txt`,`(no output)`,`UU place.txt`],answer:`UU place.txt`,feedback:{"M  place.txt":`Did you think just rewriting the file marks the conflict as resolved?`,"(no output)":`Did you think editing the file finishes the merge by itself?`},explanation:`Even after you rewrite the file's contents, Git treats this file as not combined until you tell it it is resolved with git add. So UU place.txt still shows.`,card:`unmerged`,output:`UU place.txt
`},{type:`explain`,id:`resolve`,title:`Fix it, add it, commit`,body:"Resolving a conflict means removing the markers from the file and keeping only the contents you want. You can rewrite it yourself, or pick one side with `git checkout --ours file` (current branch) or `git checkout --theirs file` (incoming branch) (the newer `git restore --ours file` and `--theirs file` do the same). Then tell Git it is resolved with `git add file`, and UU goes away (M in the first column if the contents differ from the last commit), and `git commit` finishes the merge. `git add` does not remove markers for you, so if you add with markers still in, even the `<<<<<<<` lines get committed as they are.",code:`# ~/party/  ← current directory
# └── time.txt
# time.txt contents:
#   Start: 7pm
# Current directory is a git repository.
# Committed above files as "Party plan"
git switch -c early
echo "Start: 6pm" > time.txt
git commit -am "Start early"
git switch main
echo "Start: 8pm" > time.txt
git commit -am "Start late"
git merge early
echo "Start: 7:30pm" > time.txt
git add time.txt; git status -s`,capture:`last`,compare:`exact`,trace:["`git switch -c early` → makes early and moves to it",'`echo "Start: 6pm" > time.txt` → on early, changes the start time to 6pm','`git commit -am "Start early"` → commits on early',"`git switch main` → comes back to main",'`echo "Start: 8pm" > time.txt` → on main, changes the same line to 8pm','`git commit -am "Start late"` → commits on main. Now the two branches have changed the same line differently (the result shows only the last line\'s output)',"`git merge early` → the merge stops because of the conflict",'`echo "Start: 7:30pm" > time.txt` → removes the markers and both values and rewrites the file as the one agreed line',"`git add time.txt; git status -s` → add tells Git it is resolved, so UU goes away and the first column shows M → **M  time.txt** (`-s` is short for `--short`). Now `git commit` makes the merge commit"],output:`M  time.txt
`,mistake:"Running `git add` with the conflict markers still in. UU goes away so it looks resolved, but the `<<<<<<<` and `=======` lines get committed with the file.",in_code:"When AI says it resolved a conflict, check with `cat file` or `git diff --staged` before committing that no markers remain. After finishing, check the result with `git log -1 --format=%s` (the message of the last commit) and `cat file`."},{type:`example`,id:`theory-git-conflict-ex3`,kind:`choice`,title:`Adding without fixing`,prompt:`Pick the output of the last line when these commands run in order.`,code:`# ~/party/  ← current directory
# └── place.txt
# place.txt contents:
#   Place: park
# Current directory is a git repository.
# Committed above files as "Place options"
git switch -c cafe
echo "Place: cafe" > place.txt
git commit -am "Go to cafe"
git switch main
echo "Place: riverside" > place.txt
git commit -am "Go to riverside"
git merge cafe
git add place.txt
git status -s; cat place.txt`,capture:`last`,compare:`exact`,choices:[`M  place.txt
Place: riverside`,`UU place.txt
<<<<<<< HEAD
Place: riverside
=======
Place: cafe
>>>>>>> cafe`,`M  place.txt
Place: cafe`,`M  place.txt
<<<<<<< HEAD
Place: riverside
=======
Place: cafe
>>>>>>> cafe`],answer:`M  place.txt
<<<<<<< HEAD
Place: riverside
=======
Place: cafe
>>>>>>> cafe`,feedback:{"M  place.txt\nPlace: riverside":`Did you think git add removes the conflict markers and keeps the current branch's contents?`,"UU place.txt\n<<<<<<< HEAD\nPlace: riverside\n=======\nPlace: cafe\n>>>>>>> cafe":`Did you think UU stays even after add if markers remain?`,"M  place.txt\nPlace: cafe":`Did you think git add removes the conflict markers and keeps the incoming branch's contents?`},explanation:`git add only stages the file as resolved, so UU changes to M. It does not remove the markers, so both values and the markers are still in the file.`,card:`resolve`,output:`M  place.txt
<<<<<<< HEAD
Place: riverside
=======
Place: cafe
>>>>>>> cafe
`},{type:`explain`,id:`abort`,title:`Calling off the merge: --abort`,body:"If you decide not to merge right now, `git merge --abort` takes you back to before the merge started. `git reset --hard HEAD` also overwrites the stage and working folder with the last commit and clears the merge state, but it also deletes uncommitted edits in other files, so `--abort` is safer. `git checkout --ours file` only picks the file's contents and does not finish the merge, so UU remains, and `git restore file` on an unmerged file stops with an error. There is also an option to pick one side ahead of time when merging, as in `git merge -X theirs branch`, but it cannot make new contents that are on neither side.",code:`# ~/party/  ← current directory
# └── time.txt
# time.txt contents:
#   Start: 7pm
# Current directory is a git repository.
# Committed above files as "Party plan"
git switch -c early
echo "Start: 6pm" > time.txt
git commit -am "Start early"
git switch main
echo "Start: 8pm" > time.txt
git commit -am "Start late"
git merge early
git merge --abort; cat time.txt`,capture:`last`,trace:["`git switch -c early` → makes early and moves to it",'`echo "Start: 6pm" > time.txt` → on early, changes the start time to 6pm','`git commit -am "Start early"` → commits on early',"`git switch main` → comes back to main",'`echo "Start: 8pm" > time.txt` → on main, changes the same line to 8pm','`git commit -am "Start late"` → commits on main. Now the two branches have changed the same line differently (the result shows only the last line\'s output)',"`git merge early` → the merge stops because of the conflict","`git merge --abort; cat time.txt` → cancels the merge and goes back to before merge (no output). The file has main's last commit contents → **Start: 8pm**. At this point `git status --short` shows nothing either"],output:`Start: 8pm
`,mistake:"Reaching for `git reset --hard` first because the conflict got tangled. The merge state goes away, but other uncommitted edits disappear along with it.",in_code:"If AI's conflict resolution got tangled, remember you can go back to the start with `git merge --abort`. The long `git status` guidance mentions `git merge --abort` too."},{type:`example`,id:`theory-git-conflict-ex4`,kind:`choice`,title:`After canceling the merge`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/party/  ← current directory
# └── place.txt
# place.txt contents:
#   Place: park
# Current directory is a git repository.
# Committed above files as "Place options"
git switch -c cafe
echo "Place: cafe" > place.txt
git commit -am "Go to cafe"
git switch main
echo "Place: riverside" > place.txt
git commit -am "Go to riverside"
git merge cafe
git merge --abort
cat place.txt`,capture:`last`,choices:[`Place: riverside`,`Place: cafe`,`Place: park`,`<<<<<<< HEAD
Place: riverside
=======
Place: cafe
>>>>>>> cafe`],answer:`Place: riverside`,feedback:{"Place: cafe":`Did you think --abort keeps the contents of the branch you were bringing in?`,"Place: park":`Did you think --abort goes back to before the two branches split?`,"<<<<<<< HEAD\nPlace: riverside\n=======\nPlace: cafe\n>>>>>>> cafe":`Did you think --abort only ends the merge state and leaves the file as it is?`},explanation:`--abort goes back to just before merge ran, meaning main's last commit. So place.txt is Place: riverside, which main committed.`,card:`abort`,output:`Place: riverside
`},{type:`explain`,id:`hunks`,title:`Conflict markers wrap only the clashing lines`,body:"Git splits files into chunks of lines to combine them, and wraps in conflict markers only the chunks both sides changed differently. So even in a file with many lines, the unchanged lines before and after appear only once, outside the markers (conflicts right next to each other can be grouped into one chunk), and chunks only one side changed are already combined with that side's contents. Other files that combined without conflict are already on the stage too and show M in the first column of `git status --short`. `git merge -X theirs branch` (`-X ours` for the current branch's side) also picks one side ahead of time only in these conflicting chunks, and keeps both sides' edits in other chunks.",code:`# ~/party/  ← current directory
# └── plan.txt
# plan.txt contents:
#   7pm
#   park
#   sandwiches
# Current directory is a git repository.
# Committed above files as "Party plan"
git switch -c early
printf '7pm\\ncafe\\nsandwiches\\n' > plan.txt
git commit -am "Cafe"; git switch main
printf '7pm\\nriverside\\nsandwiches\\n' > plan.txt
git commit -am "Riverside"
git merge early; cat plan.txt`,capture:`last`,trace:["`git switch -c early` → makes early and moves to it","`printf '7pm\\ncafe\\nsandwiches\\n' > plan.txt` → on early, changes only the middle line to cafe",'`git commit -am "Cafe"; git switch main` → commits on early and comes back to main',"`printf '7pm\\nriverside\\nsandwiches\\n' > plan.txt` → on main, changes the same middle line to riverside",'`git commit -am "Riverside"` → commits on main (the result shows only the last line\'s output)',"`git merge early; cat plan.txt` → the file appears after the three conflict lines. **7pm** and **sandwiches**, unchanged on both sides, appear only once each outside the markers, and only the clashing middle line is wrapped in markers, with main's **riverside** in the upper part and early's **cafe** in the lower part"],output:`Auto-merging plan.txt
CONFLICT (content): Merge conflict in plan.txt
Automatic merge failed; fix conflicts and then commit the result.
7pm
<<<<<<< HEAD
riverside
=======
cafe
>>>>>>> early
sandwiches
`,mistake:`Thinking conflict markers write the whole file twice, once per side. Only the clashing lines are written twice, so you just remove the three marker lines and the lines of the side you drop.`,in_code:"When AI shows you a conflict in a long file, you only need to compare from `<<<<<<<` to `>>>>>>>`. If the suggestion is to pick one side ahead of time, tell apart `git merge -X theirs branch`, which picks only in conflicting chunks, and `git checkout --theirs file`, which turns the whole file into one side."},{type:`example`,id:`theory-git-conflict-ex5`,kind:`choice`,title:`A merge that picks one side ahead of time`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/party/  ← current directory
# └── menu.txt
# menu.txt contents:
#   sandwich
#   water
#   fruit
# Current directory is a git repository.
# Committed above files as "Menu draft"
git switch -c snack
printf 'rice cake\\nwater\\nfruit\\n' > menu.txt
git commit -am "Rice cake"
git switch main
printf 'bread\\nwater\\norange\\n' > menu.txt
git commit -am "Bread and orange"
git merge --no-edit -X theirs snack
cat menu.txt`,capture:`last`,choices:[`bread
water
orange`,`<<<<<<< HEAD
bread
=======
rice cake
>>>>>>> snack
water
orange`,`rice cake
water
orange`,`rice cake
water
fruit`],answer:`rice cake
water
orange`,feedback:{"rice cake\nwater\nfruit":`Did you think -X theirs turns the whole file into the incoming branch's contents?`,"bread\nwater\norange":`Did you think theirs refers to the current branch, main?`,"<<<<<<< HEAD\nbread\n=======\nrice cake\n>>>>>>> snack\nwater\norange":`Did you think conflict markers stay even with -X theirs?`},explanation:`The first line is a conflicting chunk both sides changed differently, so -X theirs picks rice cake from the incoming snack. The third line is a chunk only main changed, so main's orange stays as usual, giving rice cake, water, orange.`,card:`hunks`,output:`rice cake
water
orange
`},{type:`summary`,points:["On a conflict, the merge stops with a `CONFLICT (content)` message, and the file gets both contents along with markers.","Below `<<<<<<< HEAD` is the current branch where you ran merge, and below `=======` is the incoming branch's contents.","A conflicting file shows as `UU`, and you cannot commit while UU remains.","Remove the markers and edit to the contents you want, then tell Git it is resolved with `git add` and commit. add does not remove markers for you.","`git merge --abort` goes back to before the merge. `--ours` and `--theirs` only pick contents, and `reset --hard` deletes other edits too.","Conflict markers wrap only the clashing lines, and unchanged lines appear once. `-X theirs` and `-X ours` pick one side only in conflicting chunks."]}],covers:{"git-conflict-01":[`markers`],"git-conflict-02":[`unmerged`],"git-conflict-03":[`resolve`,`abort`],"git-conflict-04":[`unmerged`,`resolve`,`abort`],"git-conflict-05":[`unmerged`,`resolve`],"git-conflict-06":[`markers`,`unmerged`,`resolve`,`abort`],"git-conflict-08":[`unmerged`,`resolve`],"git-conflict-09":[`resolve`,`unmerged`,`markers`],"git-conflict-10":[`unmerged`,`resolve`],"git-conflict-11":[`abort`,`resolve`,`unmerged`],"git-conflict-12":[`markers`,`unmerged`],"git-conflict-13":[`markers`,`unmerged`,`resolve`],"git-conflict-14":[`abort`,`markers`,`unmerged`,`resolve`],"git-conflict-15":[`resolve`,`markers`,`unmerged`],"git-conflict-16":[`unmerged`,`hunks`],"git-conflict-17":[`resolve`,`abort`,`hunks`],"git-conflict-18":[`resolve`,`unmerged`,`markers`],"git-conflict-19":[`resolve`,`unmerged`],"git-conflict-20":[`unmerged`,`resolve`,`abort`]}},{id:`theory-git-history`,version:2,concept_id:`git-history`,title:`Following the history`,minutes:15,level:`심화`,steps:[{type:`explain`,id:`show`,title:`Viewing one commit with git show`,body:"`git show` shows one commit's information and what that commit changed, and if you do not name a commit, it shows the last commit (HEAD). Add `--stat` and instead of the diff it summarizes only the changed files and line counts, and `--format=%s` shortens the top information to the one-line message. Files that commit did not change do not appear. If you name a commit, like `HEAD~1` (the commit just before) from Lesson 4, it shows that commit.",code:`# ~/song/  ← current directory
# ├── chords.txt
# └── lyrics.txt
# Current directory is a git repository.
# Committed above files as "Start song"
echo "Verse 2" >> lyrics.txt
git commit -am "Verse 2 lyrics"
echo "C G Am F" >> chords.txt
git commit -am "Chord progression"
git show --stat --format=%s
git show --stat --format=%s HEAD~1`,trace:['`echo "Verse 2" >> lyrics.txt` → adds lyrics','`git commit -am "Verse 2 lyrics"` → the first commit (the hash differs between computers)','`echo "C G Am F" >> chords.txt` → adds a line to the chords file','`git commit -am "Chord progression"` → the second commit. Now this commit is HEAD',"`git show --stat --format=%s` → only HEAD → the message **Chord progression**, a blank line, **chords.txt | 1 +**, and the total","`git show --stat --format=%s HEAD~1` → the commit just before → **Verse 2 lyrics** and **lyrics.txt | 1 +**"],output:`[main 70af026] Verse 2 lyrics
 1 file changed, 1 insertion(+)
[main b755117] Chord progression
 1 file changed, 1 insertion(+)
Chord progression

 chords.txt | 1 +
 1 file changed, 1 insertion(+)
Verse 2 lyrics

 lyrics.txt | 1 +
 1 file changed, 1 insertion(+)
`,mistake:"Thinking git show shows the whole history like log. It shows only one commit, so use `git log` to see several commits.",in_code:"`git show --stat` is the fastest way to check what AI just committed. If the file names are not what you expected, look at the changed lines too with `git show`."},{type:`example`,id:`theory-git-history-ex1`,kind:`choice`,title:`Editing again after a commit`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/song/  ← current directory
# ├── chords.txt
# └── lyrics.txt
# Current directory is a git repository.
# Committed above files as "Start song"
echo "Verse 2" >> lyrics.txt
git commit -am "Verse 2 lyrics"
echo "Am" >> chords.txt
git show --stat --format=%s`,capture:`last`,choices:[` chords.txt | 1 +
 1 file changed, 1 insertion(+)`,`Verse 2 lyrics

 lyrics.txt | 1 +
 1 file changed, 1 insertion(+)`,`Verse 2 lyrics

 chords.txt | 1 +
 lyrics.txt | 1 +
 2 files changed, 2 insertions(+)`,`Verse 2 lyrics
Start song`],answer:`Verse 2 lyrics

 lyrics.txt | 1 +
 1 file changed, 1 insertion(+)`,feedback:{"Verse 2 lyrics\n\n chords.txt | 1 +\n lyrics.txt | 1 +\n 2 files changed, 2 insertions(+)":`Did you think git show also includes edits you have not committed yet?`,"Verse 2 lyrics\nStart song":`Did you think git show shows the messages of the whole history like log?`," chords.txt | 1 +\n 1 file changed, 1 insertion(+)":`Did you think git show shows the changes in the working folder now instead of the last commit?`},explanation:`git show shows only the last commit, Verse 2 lyrics. That commit changed only lyrics.txt, and chords.txt, edited after the commit, is still only in the working folder.`,card:`show`,output:`Verse 2 lyrics

 lyrics.txt | 1 +
 1 file changed, 1 insertion(+)
`},{type:`explain`,id:`rev-file`,title:`Viewing old contents with commit:file`,body:"`HEAD~1` is the commit just before HEAD, and `HEAD~2` is the one before that. `git show commit:file` shows the file contents saved in that commit on the screen only, without changing the working folder or the history. That makes it a safe way to check old contents before undoing anything. A commit records the whole file at that moment, so you see the whole file, not just the changed lines.",code:`# ~/song/  ← current directory
# └── lyrics.txt
# lyrics.txt contents:
#   Verse 1
# Current directory is a git repository.
# Committed above files as "Start song"
echo "Verse 2" >> lyrics.txt
git commit -am "Verse 2 lyrics"
echo "Verse 3" >> lyrics.txt
git commit -am "Verse 3 lyrics"
git show HEAD~1:lyrics.txt
git show HEAD~2:lyrics.txt`,trace:['`echo "Verse 2" >> lyrics.txt` → adds Verse 2','`git commit -am "Verse 2 lyrics"` → commits (the hash differs between computers)','`echo "Verse 3" >> lyrics.txt` → adds Verse 3','`git commit -am "Verse 3 lyrics"` → commits. Now HEAD is Verse 3 lyrics, HEAD~1 is Verse 2 lyrics, and HEAD~2 is Start song',"`git show HEAD~1:lyrics.txt` → the file in the Verse 2 lyrics commit → **Verse 1**, **Verse 2**","`git show HEAD~2:lyrics.txt` → the file in the Start song commit → **Verse 1**. The current file still has three lines"],output:`[main 9d8e8e3] Verse 2 lyrics
 1 file changed, 1 insertion(+)
[main 699a422] Verse 3 lyrics
 1 file changed, 1 insertion(+)
Verse 1
Verse 2
Verse 1
`,mistake:"Reading `HEAD~1` as 'the 1st commit'. The number is how many steps back from the current commit, so `HEAD~1` is the commit just before.",in_code:"When it looks like AI broke a file, you can view and compare the earlier contents with `git show HEAD~1:file`. You can also use a hash you read in `git log --oneline`, as in `git show hash:file`."},{type:`example`,id:`theory-git-history-ex2`,kind:`line`,title:`The line that prints C and G`,prompt:`Pick the line below that prints the two lines C and G.`,code:`# ~/song/  ← current directory
# └── chords.txt
# chords.txt contents:
#   C
# Current directory is a git repository.
# Committed above files as "Chord draft"
echo "G" >> chords.txt
git commit -am "Add G"
echo "Am" >> chords.txt
git show HEAD:chords.txt
git show HEAD~1:chords.txt
cat chords.txt`,choices:[`10`,`11`,`12`],answer:`10`,check:{type:`prints`,target:`C
G`},feedback:{11:`Did you think HEAD~1 points to the last commit?`,12:`Did you think cat shows the last commit's contents instead of the working folder?`},explanation:`HEAD is the Add G commit, so line 10 shows C and G. HEAD~1 on line 11 is the commit before that, so it shows only C, and cat on line 12 also shows the uncommitted Am.`,card:`rev-file`,output:`[main 289a533] Add G
 1 file changed, 1 insertion(+)
C
G
C
C
G
Am
`},{type:`explain`,id:`graph`,title:`Reading branches with --graph`,body:"`git log --graph` draws the relationships between commits with symbols on the left. `*` is one commit, `|` is a continuing line, and `/` and `\\` are where lines split or join. The bottom is the oldest commit, so reading from bottom to top is chronological, and a merge commit at the top joins the two lines into one. The left line shows commits of the current branch where you ran merge, and the right line shows commits of the branch merged in. Between two parallel lines, the up-down order can differ from the order the commits were made.",code:`# ~/song/  ← current directory
# ├── chords.txt
# └── lyrics.txt
# Current directory is a git repository.
# Committed above files as "Start song"
git switch -c chorus
echo "Chorus" >> lyrics.txt
git commit -am "Chorus draft"
git switch main
echo "C G" >> chords.txt
git commit -am "Chord progression"
git switch chorus
git merge --no-edit main
git log --graph --format=%s`,capture:`last`,trace:["`git switch -c chorus` → makes chorus and moves to it",'`echo "Chorus" >> lyrics.txt` → adds lyrics','`git commit -am "Chorus draft"` → commits on chorus',"`git switch main` → comes back to main",'`echo "C G" >> chords.txt` → on main, edits the chords file instead','`git commit -am "Chord progression"` → main gets a commit too, so history splits into two lines',"`git switch chorus` → comes back to the work branch chorus","`git merge --no-edit main` → brings main's Chord progression into chorus, creating the merge commit **Merge branch 'main' into chorus** (the result shows only the last command's output)","`git log --graph --format=%s` → read from bottom to top. From **Start song**, it passes the `|/` spot and splits into two lines: the left line has **Chorus draft** from the current branch chorus, the right line has **Chord progression** from main, which came in, and they join at the `|\\` spot into the merge commit at the top"],output:`*   Merge branch 'main' into chorus
|\\  
| * Chord progression
* | Chorus draft
|/  
* Start song
`,mistake:`Reading the graph as chronological from top to bottom. log is newest first, so the top is the most recent merge commit and the bottom is the oldest commit.`,in_code:"When the history gets confusing after AI merged branches several times, it recommends `git log --oneline --graph`. To see all branches together, add `--all`."},{type:`example`,id:`theory-git-history-ex3`,kind:`choice`,title:`When new commits are on only one side`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/song/  ← current directory
# └── lyrics.txt
# Current directory is a git repository.
# Committed above files as "Start song"
git switch -c outro
echo "Ending" >> lyrics.txt
git commit -am "Outro"
git switch main
git merge outro
git log --graph --format=%s`,capture:`last`,choices:[`* Start song
* Outro`,`* Outro`,`* Outro
* Start song`,`*   Merge branch 'outro'
|\\  
| * Outro
|/  
* Start song`],answer:`* Outro
* Start song`,feedback:{"*   Merge branch 'outro'\n|\\  \n| * Outro\n|/  \n* Start song":`Did you think merging always creates a split and a merge commit, even when main has no new commits?`,"* Start song\n* Outro":`Did you think the graph draws the oldest commit at the top?`,"* Outro":`Did you think a fast-forward drops the earlier commit from the history?`},explanation:`main has no new commits, so git merge only moves main forward to Outro with a fast-forward. There is no split and no merge commit, so the graph is a single line.`,card:`graph`,output:`* Outro
* Start song
`},{type:`explain`,id:`range`,title:`Finding commits on only one side with A..B`,body:"`git log A..B` shows only commits that are in B and not in A. So `main..chorus` means commits only on chorus that are not merged into main yet. `^main chorus` and `chorus --not main` mean the same thing: 'leave out commits that are in main'. Reversed, `chorus..main` is commits only on main, and if you write just a branch name without a range, as in `git log chorus`, you get that branch's whole history, back to the first commit.",code:`# ~/song/  ← current directory
# └── lyrics.txt
# Current directory is a git repository.
# Committed above files as "Start song"
git switch -c chorus
echo "Chorus" >> lyrics.txt
git commit -am "Chorus draft"
echo "Chorus 2" >> lyrics.txt
git commit -am "Polish chorus"
git switch main
git log --format=%s main..chorus`,capture:`last`,trace:["`git switch -c chorus` → makes chorus and moves to it",'`echo "Chorus" >> lyrics.txt` → adds lyrics','`git commit -am "Chorus draft"` → commits on chorus','`echo "Chorus 2" >> lyrics.txt` → edits one more line','`git commit -am "Polish chorus"` → makes a second commit on chorus',"`git switch main` → comes back to main. main has only Start song (the result shows only the last command's output)","`git log --format=%s main..chorus` → only commits in chorus and not in main, newest first → **Polish chorus**, **Chorus draft**. Start song, which is in both branches, is left out"],output:`Polish chorus
Chorus draft
`,mistake:"Reading `A..B` as commits only in A. It means commits only on the B side, written after the two dots, so reversing the direction changes the result too.",in_code:"Before merging a branch AI made, check which commits will come in with `git log --oneline main..branch`. If nothing appears, there are no commits to merge."},{type:`example`,id:`theory-git-history-ex4`,kind:`choice`,title:`The range reversed`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/song/  ← current directory
# ├── chords.txt
# └── lyrics.txt
# Current directory is a git repository.
# Committed above files as "Start song"
git switch -c chorus
echo "Chorus" >> lyrics.txt
git commit -am "Chorus draft"
git switch main
echo "C G" >> chords.txt
git commit -am "Chord progression"
git log --format=%s chorus..main`,capture:`last`,choices:[`Chord progression
Start song`,`(no output)`,`Chord progression`,`Chorus draft`],answer:`Chord progression`,feedback:{"Chorus draft":`Did you think A..B shows commits only in A?`,"Chord progression\nStart song":`Did you think commits in both branches are part of the range too?`,"(no output)":`Did you think nothing appears if you use the branch you are on in the range?`},explanation:`chorus..main means commits in main and not in chorus, so only Chord progression appears. Start song, which both branches share, is left out.`,card:`range`,output:`Chord progression
`},{type:`explain`,id:`first-parent`,title:`HEAD~1 of a merge commit is the first parent`,body:"A merge commit has two parent commits: the commit of the branch where you ran merge is the first parent, and the commit of the branch you brought in is the second parent. `HEAD~1` and `HEAD~2` always go back along the first parent, so `HEAD~1` of a merge commit is the commit on the side of the branch where you ran merge. `git log --first-parent` also follows only first parents, showing in a single line only the commits piled up on that branch and the merge commits. `--no-ff` is an option that makes a merge commit even when a fast-forward could finish the merge.",code:`# ~/song/  ← current directory
# ├── chords.txt
# └── lyrics.txt
# Current directory is a git repository.
# Committed above files as "Start song"
git switch -c chorus
echo "Chorus" >> lyrics.txt
git commit -am "Chorus draft"
git switch main
git merge --no-ff --no-edit chorus
git log --first-parent --format=%s`,capture:`last`,trace:["`git switch -c chorus` → makes chorus and moves to it",'`echo "Chorus" >> lyrics.txt` → adds lyrics','`git commit -am "Chorus draft"` → commits on chorus',"`git switch main` → comes back to main. main has no new commits","`git merge --no-ff --no-edit chorus` → a fast-forward could finish it, but because of `--no-ff`, it makes the merge commit Merge branch 'chorus'. The first parent is main's Start song, and the second parent is chorus's Chorus draft (the result shows only the last line's output)","`git log --first-parent --format=%s` → following only first parents → **Merge branch 'chorus'**, **Start song**. Chorus draft is on the second parent's side, so it is left out, and for the same reason `HEAD~1` is Start song too"],output:`Merge branch 'chorus'
Start song
`,mistake:"Reading `HEAD~1` of a merge commit as the last commit of the branch you brought in. `HEAD~1` is always the first parent, the side of the branch where you ran merge, so `git show HEAD~1:file` shows that branch's contents from before the merge.",in_code:"In a repository where feature branches are merged with `--no-ff`, `git log --first-parent --oneline` on main shows, in order, only the merges into main and the commits made directly on main. When AI uses `HEAD~1` to see the state just before a merge, it points to the pre-merge commit on the side where merge was run."},{type:`example`,id:`theory-git-history-ex5`,kind:`choice`,title:`A merge with commits on both sides`,prompt:`Pick the output of the last command when these commands run in order.`,code:`# ~/song/  ← current directory
# ├── chords.txt
# └── lyrics.txt
# Current directory is a git repository.
# Committed above files as "Start song"
git switch -c bridge
echo "Bridge" >> lyrics.txt
git commit -am "Bridge lyrics"
git switch main
echo "Am F" >> chords.txt
git commit -am "Change chords"
git merge --no-edit bridge
git log -1 --format=%s HEAD~1`,capture:`last`,choices:[`Bridge lyrics`,`Merge branch 'bridge'`,`Start song`,`Change chords`],answer:`Change chords`,feedback:{"Bridge lyrics":`Did you think HEAD~1 of a merge commit is the last commit of the branch you brought in?`,"Merge branch 'bridge'":`Did you think HEAD~1 points to the current commit (HEAD) itself?`,"Start song":`Did you think HEAD~1 is the commit from before the two branches split?`},explanation:`The merge commit's first parent is Change chords, the last commit of main, where merge was run, and the second parent is bridge's Bridge lyrics. HEAD~1 follows the first parent, so Change chords appears.`,card:`first-parent`,output:`Change chords
`},{type:`summary`,points:["`git show` shows only one commit (HEAD by default). `--stat` gives the changed files and line counts, and `--format=%s` gives the one-line message.","`HEAD~1` is the commit just before, and `HEAD~2` is the one before that. `git show commit:file` shows that commit's whole file on the screen only.","Read `--graph` from bottom to top. History splits at `|/` and joins into a merge commit at `|\\`, and fast-forwarded history is a single line.","`A..B` is commits only in B. `^A B` and `B --not A` are the same, and reversing the direction changes the result.","`HEAD~1` of a merge commit is the first parent, the commit on the side of the branch where you ran merge. `git log --first-parent` shows only that line."]}],covers:{"git-history-01":[`show`],"git-history-02":[`rev-file`],"git-history-03":[`graph`],"git-history-04":[`range`],"git-history-05":[`rev-file`],"git-history-06":[`graph`,`range`],"git-history-07":[`range`,`graph`],"git-history-08":[`rev-file`,`show`],"git-history-09":[`rev-file`],"git-history-10":[`rev-file`,`show`],"git-history-11":[`range`,`rev-file`],"git-history-12":[`range`],"git-history-13":[`graph`],"git-history-14":[`rev-file`,`show`],"git-history-15":[`range`,`graph`],"git-history-16":[`first-parent`,`graph`,`show`],"git-history-17":[`first-parent`,`rev-file`],"git-history-18":[`range`,`show`],"git-history-19":[`range`,`rev-file`]}}]};export{e as default};