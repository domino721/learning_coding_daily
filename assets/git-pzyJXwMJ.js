var e={"git-status-02@v2":{title:`Edited file and new memo in status`,prompt:`Choose the output of the last command when the commands below run in order.`,hints:[`First sort out whether main.py and notes.txt were already committed and whether git add was ever run on them.`,`Of the two status columns in --short, the first is the stage (added) and the second is the working folder. A file Git has never seen is shown as ??.`],explanation:`git status --short lists only changed files, one per line, with a two-letter status in front. The first column is the stage (what git add has set aside for the next commit) and the second is the working folder. main.py changed after it was committed but has not been added yet, so it shows " M" with M in the second column. notes.txt is a new file Git has never tracked, so it shows ??, and README.md, which did not change, does not appear. After git add main.py the M moves to the first column as "M ", and adding a new file shows "A ". This is the first command to run to see what changed after an AI edits your files. In the code, echo "text" >> file appends a line to the end of a file, and echo "text" > file creates the file with that content.`,code:`# ~/app/  ← current directory
# ├── README.md
# └── main.py
# main.py contents:
#   print(1)
# Current directory is a git repository.
# Committed above files as "First commit"
echo "print(2)" >> main.py
echo "memo" > notes.txt
git status --short`,choice_feedback:{"M  main.py\n?? notes.txt":`Did you think editing a file immediately puts it on the stage for the next commit?`," M main.py\nA  notes.txt":`Did you think Git starts tracking and adds a newly created file on its own?`," M main.py":`Did you think new files Git does not track are left out of status?`}},"git-status-01@v2":{title:`First commit of a memo folder`,prompt:`You want to record (commit) notes.txt in the memo folder with Git for the first time. Stack all three lines below in the order you would run them.`,hints:[`Think about what must exist before any git command works, and what a commit records.`,`git init creates a repository, git add picks the files for the next commit, and git commit records what was picked.`],explanation:`git init turns the current folder into a Git repository (a hidden .git folder appears). Only once the repository exists can git add put files on the stage (the list for the next commit), and git commit records only what is on the stage. So the order is init → add → commit. Running add before init gives "fatal: not a git repository", and committing without add reports "nothing added to commit" and creates no commit. "Add memo" after -m is the commit message, which later tells you in git log what was done. On a computer where you have never used Git, set the author with git config --global user.name "Name" and git config --global user.email "email" before committing; otherwise commit fails with "Please tell me who you are".`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   first memo`,choices:[`git init`,`git commit -m "Add memo"`,`git add notes.txt`]},"git-status-03@v2":{title:`Committing the code but not the private memo`,prompt:`You want to commit only the change to main.py and leave notes.txt, a private memo, uncommitted. Stack the lines you need in the order you would run them. Two lines are not used.`,hints:[`Recall which file changes go into a commit and how those files are chosen.`,`Only the paths written after git add go onto the stage. . means the whole current folder.`],explanation:`A commit contains only the changes put on the stage with git add. If you stage only main.py with git add main.py and then run git commit, notes.txt is left untouched as ?? (an untracked file). The . in git add . means the whole current folder, so notes.txt would be staged and committed too, and running commit before add finds an empty stage and creates no commit. You also don't need to delete a file to keep it out of a commit. When an AI tells you to run "git add .", first check with git status that files that must not be uploaded, such as a .env holding passwords or a private memo, are not going in with it.`,code:`# ~/app/  ← current directory
# └── main.py
# main.py contents:
#   print("hi")
# Current directory is a git repository.
# Committed above files as "First commit"
echo 'print("hello")' >> main.py
echo "private memo" > notes.txt`,choices:[`rm notes.txt`,`git add .`,`git commit -m "Add greeting"`,`git add main.py`]},"git-status-04@v3":{title:`New module left out of the commit`,prompt:`Following an AI's instructions, you created utils.py, made main.py import it, and committed. The last line shows the status and then the list of files Git tracks; its first line was ?? utils.py, and utils.py was missing from the list. On a teammate's computer that received this commit, an error said utils could not be found. Choose the line that must be fixed.`,hints:[`Recall what state of utils.py the ?? in the last output means, and what goes into a commit.`,`git commit records only files put on the stage with git add. Find where the new file should have been staged.`],explanation:`Line 8 creates utils.py and line 9 adds import utils to main.py. But line 10 stages only main.py, so the commit on line 11 records only the change to main.py and leaves utils.py out. After the commit, utils.py is still ?? (an untracked new file) and is not in the list Git tracks (git ls-files), so anyone who receives this commit has no utils.py and gets ModuleNotFoundError. Changing line 10 to git add main.py utils.py (or git add .) commits both files, and the last line then shows no status entries and lists utils.py among the tracked files. Deleting line 8 makes the status clean, but then utils.py does not exist at all, so the teammate's error remains. After committing work in which an AI had you create new files, checking that git status is clean and that the new files are in the tracked list prevents this kind of omission.`,code:`# ~/app/  ← current directory
# ├── README.md
# └── main.py
# main.py contents:
#   print("hello")
# Current directory is a git repository.
# Committed above files as "First commit"
echo "def add(a, b): return a + b" > utils.py
echo "import utils" >> main.py
git add main.py
git commit -m "Add utils"
git status --short; git ls-files`,choice_feedback:{11:`Did you think the commit command picks up new files in the folder on its own?`,8:`Did you think the line that creates utils.py failed, so the file was never made?`,9:`Did you think the line that adds the import to main.py is why utils cannot be found?`}},"git-commit-01@v2":{title:`Reading the memo commit log`,prompt:`Choose the output of the last command when the commands below run in order. --format=%s is an option that shows only the message of each commit on one line.`,hints:[`Count how many commits there are in total and write down the order in which they were stacked.`,`git log shows the history backwards, starting from the most recent commit.`],explanation:`On top of the starting "First commit", "Meeting notes" and then "Add groceries" are stacked, so there are three commits. git log shows this history starting from the most recent commit, so the top line is Add groceries and the bottom line is First commit. --format=%s asks for only each commit's message (subject); without options, git log shows each commit's unique ID (hash), author, date and message over several lines. git log --oneline shows a short ID and the message on one line each. When an AI mentions "the last commit" or "the previous commit", it means the top line of the log and the line below it.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# Current directory is a git repository.
# Committed above files as "First commit"
echo "meeting" >> notes.txt
git add notes.txt
git commit -m "Meeting notes"
echo "groceries" >> notes.txt
git add notes.txt
git commit -m "Add groceries"
git log --format=%s`,choices:[`Add groceries
Meeting notes
First commit`,`Add groceries`,`Add groceries
Meeting notes`,`First commit
Meeting notes
Add groceries`],answer:`Add groceries
Meeting notes
First commit`,choice_feedback:{"첫 기록\n회의 메모\n장보기 추가":`Did you think the history is shown in the order it was made (oldest first)?`,"장보기 추가":`Did you think git log shows only the last commit?`,"장보기 추가\n회의 메모":`Did you think the "First commit" that was already there is left out because it was not made this time?`}},"git-commit-02@v2":{title:`A line appended after git add`,prompt:`You ran the commands below in order. The last command shows the contents of main.py recorded in the commit just made (HEAD). Choose the output of the last command.`,hints:[`Check how many lines main.py had at the moment git add ran.`,`git add copies the file's contents at that moment onto the stage. Later edits do not go onto the stage until you add again.`],explanation:`git add copies main.py's contents at that moment (print(1) and print(2)) onto the stage. Appending print(3) afterwards does not change the staged copy, so git commit records only up to print(2). git show HEAD:main.py shows the whole main.py recorded in the latest commit (HEAD), so print(1) and print(2) appear. print(3) remains an uncommitted edit and shows as " M main.py" in git status --short. If you edit a file again after adding it, add it again before committing so the new edit is recorded too.`,code:`# ~/app/  ← current directory
# └── main.py
# main.py contents:
#   print(1)
# Current directory is a git repository.
# Committed above files as "First commit"
echo "print(2)" >> main.py
git add main.py
echo "print(3)" >> main.py
git commit -m "Add output"
git show HEAD:main.py`,choice_feedback:{"print(1)\nprint(2)\nprint(3)":`Did you think a commit records the files exactly as they are in the folder at that moment?`,"print(1)":`Did you think editing the file after add cancels the earlier add?`,"print(2)":`Did you think a commit stores only the changed lines?`}},"git-commit-03@v3":{title:`One file left uncommitted`,prompt:`As an AI told you, you edited or created three files and committed them all at once. The last line shows the status and then the list of files Git tracks, and its first line was ?? config.py. Choose the line to fix so that the changes to all three files are committed.`,hints:[`Work out what state of config.py the ?? left after the commit means, and compare what is different about config.py among the three files.`,`git commit -a automatically adds only changes to files Git already tracks. A newly created file must be added separately.`],explanation:`git commit -am "message" combines -a (automatically add changes to tracked files) and -m (message). main.py and README.md were in the first commit and are tracked, so their changes are included automatically, but config.py, created for the first time on line 8, is unknown to Git, so -a does not touch it. That is why config.py is still ?? after the commit and is not in the tracked list (git ls-files). Replacing line 9 with two lines, git add . and git commit -m "Add config", stages the new file too, so all three files are committed and the last line shows no status entries and lists config.py among the tracked files. Deleting line 8 makes the status clean, but config.py is never created, so the three files cannot be committed. When an AI tells you to commit everything with "git commit -am" and you have created new files, git add them first.`,code:`# ~/app/  ← current directory
# ├── README.md
# └── main.py
# Current directory is a git repository.
# Committed above files as "First commit"
echo "print(1)" >> main.py
echo "usage" >> README.md
echo "DEBUG = True" > config.py
git commit -am "Add config"
git status --short; git ls-files`,choice_feedback:{8:`Did you think creating the new file with > was the problem?`,6:`Did you think the change appended to main.py with >> was also left out of the commit, like config.py?`,7:`Did you think the change appended to README.md with >> was also left out of the commit, like config.py?`}},"git-commit-04@v2":{title:`Only the commits that touched notes.txt`,prompt:`Several commits have piled up while you worked with an AI. Select all commands that, placed in the blank, print only the messages of commits that changed notes.txt, newest first.`,hints:[`First make a table of which file each of the four commits changed.`,`Giving git log a file path shows only commits that changed that file. A number such as -2 shows that many recent commits, whatever file they changed.`],explanation:`The commits were stacked in this order: First commit (todo.txt), Meeting notes (creates notes.txt), Add task (todo.txt), Lunch notes (notes.txt). Giving git log a path shows only the commits that changed that file, newest first, so Lunch notes and Meeting notes appear. -- marks "paths start here"; for the name of an existing file such as notes.txt you can leave it out and get the same result, but it is needed for deleted files or names that could be mistaken for a branch name. Without a path all four commits appear, and -2 shows the two most recent commits (Lunch notes and Add task) without choosing by file. git log -- path is the first step when tracing when and how a file an AI edited has changed.`,code:`# ~/memo/  ← current directory
# └── todo.txt
# Current directory is a git repository.
# Committed above files as "First commit"
echo "meeting" > notes.txt
git add notes.txt
git commit -m "Meeting notes"
echo "cleaning" >> todo.txt
git commit -am "Add task"
echo "lunch" >> notes.txt
git commit -am "Lunch notes"
____`,option_explanations:[`-- marks notes.txt as a path, so only Lunch notes and Meeting notes, which changed it, appear newest first.`,`With no path, all four messages appear, including Add task and First commit, which changed only todo.txt.`,`notes.txt is an existing file name, so it is read as a path even without --, and only Lunch notes and Meeting notes appear.`,`-2 does not choose by file; it shows the two latest commits, Lunch notes and Add task, which changed todo.txt.`,`The path given is todo.txt, so Add task and First commit, which changed that file, appear.`]},"git-diff-01@v2":{title:`Applying an AI's port change diff`,prompt:`An AI gave you change.diff to change a setting. After applying it with the commands below, choose the output of the last command. git apply applies the changes in a diff file to the actual files.`,hints:[`Sort the lines of change.diff into those starting with -, those starting with +, and those starting with a space.`,`Lines starting with - are removed and lines starting with + take their place; lines starting with a space are unchanged surrounding lines (context).`],explanation:`A diff compares the before and after versions line by line. --- a/config.txt refers to the file before the change and +++ b/config.txt to the file after it, and @@ -1,3 +1,3 @@ is the range: the 3 lines from line 1 before become the 3 lines from line 1 after. Below it, lines starting with - are removed, lines starting with + are inserted, and lines starting with a space are unchanged context. So port=8000 becomes port=9000, while name=shop and debug=true stay as they are. When an AI shows a code change as a diff, just pairing the - lines with the + lines tells you what changes.`,code:`# ~/app/  ← current directory
# ├── change.diff
# └── config.txt
# config.txt contents:
#   name=shop
#   port=8000
#   debug=true
# change.diff contents:
#   --- a/config.txt
#   +++ b/config.txt
#   @@ -1,3 +1,3 @@
#    name=shop
#   -port=8000
#   +port=9000
#    debug=true
git apply change.diff
cat config.txt`,choice_feedback:{"name=shop\nport=8000\nport=9000\ndebug=true":`Did you think - lines are kept and only the + lines are added?`,"name=shop\nport=8000\ndebug=true":`Did you think - lines show the result and + lines the original, so nothing changes?`,"port=9000":`Did you think applying a diff leaves only the + lines?`}},"git-diff-02@v2":{title:`Checking two edits with git diff`,prompt:`Choose the output shown on screen when the commands below run in order. --name-only is an option that shows only the names of changed files.`,hints:[`First split the two files into the one you ran git add on and the one you did not.`,`git diff compares the working folder with the stage, and git diff --staged compares the stage with the last commit.`],explanation:`git diff compares files in the working folder with the stage (the last added state), so it shows only changes not added yet. a.txt was put on the stage with git add, so it is left out of git diff and only b.txt appears. git diff --staged (same as --cached) compares the stage with the last commit and shows the changes that will go into the next commit, so only a.txt appears. It is easy to think a change has vanished when git diff shows nothing after add; in that case check with --staged. Without --name-only, the changed lines appear with - and + instead of file names.`,code:`# ~/app/  ← current directory
# ├── a.txt
# └── b.txt
# Current directory is a git repository.
# Committed above files as "First commit"
echo "apple" >> a.txt
echo "pear" >> b.txt
git add a.txt
git diff --name-only
git diff --staged --name-only`,choice_feedback:{"a.txt\nb.txt":`Did you think git diff shows added changes and --staged shows changes not added yet?`,"a.txt\nb.txt\na.txt":`Did you think git diff shows every change since the last commit, whether added or not?`,"b.txt\na.txt\nb.txt":`Did you think --staged shows every change that is not committed yet?`}},"git-diff-03@v2":{title:`Fee and tax diff applied to shop.py`,prompt:`An AI gave you change.diff to add a fee and tax. After applying it, select all lines that print 1 when placed in the blank, that is, lines that exist as-is in shop.py after the change. grep -c -x counts the lines exactly equal to the text in the ____ position.`,hints:[`Sort each line of the diff by its first character (space, - or +) into lines that stay, lines that are removed, and lines that are inserted.`,`The file after applying is the context lines and + lines joined in order from the top. - lines do not remain.`],explanation:`After this diff is applied, the file is the context lines (starting with a space) and + lines joined from the top: price = 1000, fee = 500, tax = 100, total = price + fee + tax, print(total), five lines in all. @@ -1,4 +1,5 @@ also says 4 lines before become 5 lines after, so the count matches. So fee = 500, tax = 100 and print(total) each appear once and print 1, while fee = 0 and total = price + fee, removed with -, print 0. - and + lines do not have to pair up; a + line on its own, like tax = 100, adds a new line. When an AI gives you a diff that changes many lines at once, read only the context and + lines in order to picture the code after the change.`,code:`# ~/app/  ← current directory
# ├── change.diff
# └── shop.py
# shop.py contents:
#   price = 1000
#   fee = 0
#   total = price + fee
#   print(total)
# change.diff contents:
#   --- a/shop.py
#   +++ b/shop.py
#   @@ -1,4 +1,5 @@
#    price = 1000
#   -fee = 0
#   +fee = 500
#   +tax = 100
#   -total = price + fee
#   +total = price + fee + tax
#    print(total)
git apply change.diff
grep -c -x "____" shop.py`,option_explanations:[`It is removed as a - line and replaced by total = price + fee + tax, so no identical line remains and 0 prints.`,`It is a context line starting with a space, so it stays after applying; one identical line exists and 1 prints.`,`A + line is added as a new line even without a matching - line, so one such line exists after applying and 1 prints.`,`It starts with -, so applying removes it and fee = 500 takes its place; 0 prints.`,`The new value from the + line goes where the - line fee = 0 was removed, so one such line exists and 1 prints.`]},"git-diff-04@v2":{title:`AI diff that no longer applies`,prompt:`An AI gave you a diff that turns off debug mode. Line 7 saves lines 8-14, up to EOF, as the file change.diff. But git apply fails with "error: config.txt: patch does not apply" and config.txt is unchanged. Choose the diff line that must be fixed to match the current config.txt.`,hints:[`Think about which lines of the diff git apply looks for in the current file to find where to apply it, and compare those lines with the current config.txt.`,`Context lines (starting with a space) and - lines must appear exactly in the current file for the diff to apply. If the file changed after the AI made the diff, those lines no longer match.`],explanation:`git apply looks for the place where the diff's context lines (starting with a space) and - lines appear exactly in the current file, and applies the change there. This diff was made when port was 8000, so the context on line 12 is " port=8000", but the current config.txt has port=9000, so git cannot find the place and refuses with "patch does not apply". The file therefore stays unchanged and cat config.txt still shows debug=true. Changing line 12 to " port=9000" makes the context match, and debug becomes false. The -debug=true on line 13 matches the current file, and the + line on line 14 is new content, so it is not compared. A diff or code snippet an AI made from an older version of a file may not match the current file, so when applying is refused, compare the context lines with the current file first.`,code:`# ~/app/  ← current directory
# └── config.txt
# config.txt contents:
#   name=shop
#   port=9000
#   debug=true
cat > change.diff <<'EOF'
--- a/config.txt
+++ b/config.txt
@@ -1,3 +1,3 @@
 name=shop
 port=8000
-debug=true
+debug=false
EOF
git apply change.diff
cat config.txt`,choice_feedback:{13:`Did you think the line to remove, -debug=true, differs from the current file, so the diff cannot apply?`,14:`Did you think the +debug=false line must match a line already in the file for the diff to apply?`,11:`Did you think the first context line, name=shop, is the one that does not match?`}},"git-undo-01@v2":{title:`Discarding an unadded memo edit`,prompt:`Choose the output of the last command when the commands below run in order.`,hints:[`First check whether the line added with echo was added or committed, then think about what git restore uses as its reference when restoring a file.`,`git restore file discards working folder edits and restores the file to its staged contents (the last added state, which equals the last commit if nothing was added).`],explanation:`echo appended "go to the bank" to notes.txt, but neither git add nor git commit ran, so the line exists only as an edit in the working folder. git restore notes.txt restores this file to its staged contents. Nothing was added this time, so the stage matches the last commit ("First commit"); the edit is discarded and cat shows only "buy milk". restore does not delete commit history or remove the file, but the discarded edit was never stored by Git, so it cannot be recovered. When an AI says "to undo changes, run git restore file", check what will be thrown away with git diff first. Older instructions write the same thing as git checkout -- notes.txt.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"
echo "go to the bank" >> notes.txt
git restore notes.txt
cat notes.txt`,choices:[`buy milk`,`buy milk
go to the bank`,`go to the bank`,`cat: notes.txt: No such file or directory`],answer:`buy milk`,choice_feedback:{"우유 사기\n은행 가기":`Did you think git restore brings back deleted content, so with nothing deleted it leaves the file alone?`,"은행 가기":`Did you think restore removes the original line and keeps only the line just added?`,"cat: notes.txt: No such file or directory":`Did you think restore deletes the file as if it had never existed?`}},"git-undo-02@v2":{title:`Taking a wrongly added todo off the stage`,prompt:`You meant to commit only notes.txt but ran git add on todo.txt too. Choose the output of the last command when the commands below run in order.`,hints:[`Check which file is named after git restore --staged, and whether that file changes on the stage or in the working folder.`,`git restore --staged takes a file off the stage only. A new file that was added for the first time becomes untracked (??) again, and its contents stay.`],explanation:`git add notes.txt todo.txt put both files on the stage (the place for the next commit). git restore --staged todo.txt takes only todo.txt off the stage, so this newly created file is once again untracked by Git and shows as ??. The file and its contents remain in the working folder. notes.txt was not touched, so it is still on the stage and shows M in the first column. git restore without --staged discards working folder edits, so tell the two apart. When an AI says "take a file you added by mistake off the stage with git restore --staged file", you do not lose your edits. The git reset file in older instructions does the same thing.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"
echo "go to the bank" >> notes.txt
echo "prepare meeting" > todo.txt
git add notes.txt todo.txt
git restore --staged todo.txt
git status --short`,choice_feedback:{"M  notes.txt\nA  todo.txt":`Did you think restore with --staged changes nothing?`,"M  notes.txt":`Did you think restore deletes the todo.txt file itself?`,"?? todo.txt":`Did you think restore --staged todo.txt also undoes the changes to the other file?`}},"git-undo-03@v2":{title:`Undoing a mistake in just one memo file`,prompt:`You want to remove only the line you put into notes.txt by mistake. The edit to plan.txt and the new draft.txt must stay. Select all commands that do this when placed in the blank.`,hints:[`For each command, work out whether it restores one file or the whole folder, and whether it changes the working folder or the stage.`,`git restore file and git checkout -- file restore just that file to its staged contents. git restore . restores every tracked file, and git reset --hard also resets the stage to the last commit; neither touches untracked new files.`],explanation:`git restore notes.txt and the older git checkout -- notes.txt restore only the named notes.txt to its staged contents (here equal to the last commit, since nothing was added), so the edit to plan.txt and draft.txt remain. git restore . restores every tracked file, and git reset --hard resets both the stage and the working folder to the last commit, so plan.txt's "Tue: meeting" disappears too. However, draft.txt was never added and is not tracked by Git, so neither of these deletes it. git restore --staged notes.txt takes a file off the stage, so notes.txt, which was never staged, keeps its contents. When an AI gives you an undo command, first check whether it applies to one file or to the whole folder (. or --hard).`,code:`# ~/memo/  ← current directory
# ├── notes.txt
# └── plan.txt
# notes.txt contents:
#   buy milk
# plan.txt contents:
#   Mon: report
# Current directory is a git repository.
# Committed above files as "First commit"
echo "wrong line" >> notes.txt
echo "Tue: meeting" >> plan.txt
echo "idea" > draft.txt
____`,option_explanations:[`It resets both the stage and working folder to the last commit, so plan.txt's Tue: meeting disappears along with the wrong line.`,`. is the whole current folder, so every tracked file is restored and plan.txt's Tue: meeting disappears too.`,`It only takes files off the stage, so the wrong line stays in notes.txt, which was never staged.`,`This older form restores only notes.txt, named after --, so just the wrong line goes; plan.txt's edit and draft.txt stay.`,`It restores only the named notes.txt, so the wrong line goes while plan.txt's Tue: meeting and draft.txt stay.`]},"git-undo-04@v2":{title:`Undoing a bad commit but keeping work in progress`,prompt:`The last commit, "Change amount", was wrong, so you undid it as an AI told you. The commit is gone, but plan.txt's "Tue: meeting", which had not been committed yet, disappeared too. Choose the line to fix so that only the bad commit's changes are undone and your work in progress stays.`,hints:[`Check where plan.txt's "Tue: meeting" existed just before the undo command ran: in a commit, on the stage, or only in the working folder.`,`git reset --hard moves the history and also overwrites uncommitted edits in the working folder. git revert does not delete history; it creates a new commit that applies the commit in reverse.`],explanation:`git reset --hard HEAD~1 moves the branch back one commit (HEAD~1, "First commit") and overwrites the working folder and the stage with that commit's state. So along with the bad "Change amount" commit, plan.txt's "Tue: meeting", which existed only in the working folder without being committed, was wiped out, and Git never stored that edit, so it cannot be recovered. Changing line 13 to git revert --no-edit HEAD creates a new commit, Revert "Change amount", that applies the last commit in reverse; notes.txt goes back to amount: 1000 and the edit to plan.txt, which has nothing to do with that commit, stays (--no-edit skips the message editor). revert keeps the history and records the undo, so it is safe even for commits already shared with others. When an AI suggests a command with --hard, first check with git status whether you have uncommitted edits.`,code:`# ~/memo/  ← current directory
# ├── notes.txt
# └── plan.txt
# notes.txt contents:
#   amount: 1000
# plan.txt contents:
#   Mon: report
# Current directory is a git repository.
# Committed above files as "First commit"
echo "amount: 9999" > notes.txt
git commit -am "Change amount"
echo "Tue: meeting" >> plan.txt
git reset --hard HEAD~1
git log --format=%s`,choice_feedback:{11:`Did you think commit -am also put plan.txt's edit into the commit, so it vanished with it?`,12:`Did you think the command that appended to plan.txt did not save properly, so "Tue: meeting" vanished?`,10:`Did you think the line that wrongly edited notes.txt is the one to fix?`}},"git-branch-01@v2":{title:`Back on main after an idea branch`,prompt:`Choose the output of the last command when the commands below run in order. This repository's default branch is main.`,hints:[`Think about which branch you were on when the "Change task" commit was made, and which branch's contents notes.txt follows right after git switch main.`,`A commit is stacked only on the branch you are on at the time. git switch changes the files in the working folder to the last commit of the branch you move to.`],explanation:`git switch -c idea creates a new branch idea that splits off from the current commit and moves to it. The commit "Change task", which then rewrote notes.txt as "go to the bank", is stacked only on the idea branch. When you return with git switch main, Git changes the files in the working folder to the contents of main's last commit ("First commit"), so cat shows "buy milk". idea's commit has not disappeared; it stays on the idea branch and shows up again after git switch idea. A branch is a line of commit history, not a copy of the folder, so when an AI says "experiment on a new branch", it means try things without touching main. The git checkout -b idea in older instructions does the same thing. Depending on your Git settings, git init may name the default branch master, so check the name in your own repository with git branch first.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c idea
echo "go to the bank" > notes.txt
git commit -am "Change task"
git switch main
cat notes.txt`,choices:[`buy milk
go to the bank`,`go to the bank`,`cat: notes.txt: No such file or directory`,`buy milk`],answer:`buy milk`,choice_feedback:{"은행 가기":`Did you think a commit goes into every branch, or that switching branches leaves the file as you last edited it?`,"우유 사기\n은행 가기":`Did you think returning to main merges the two branches' contents on its own?`,"cat: notes.txt: No such file or directory":`Did you think creating a new branch moves the file to that branch, so it disappears from main?`}},"git-branch-02@v2":{title:`Merging the idea branch into main`,prompt:`You want to add a task to notes.txt, commit that work on a new idea branch (never directly on main), and then bring that commit into main. Arrange all five lines below in order. This repository's default branch is main.`,hints:[`Follow which branch you are on as each line runs, and into which branch the branch named after git merge is merged.`,`A commit is stacked on the current branch, and git merge name brings the branch with that name into the current branch. So commit the work on idea, and before merging move to main, the receiving side.`],explanation:`After git switch -c idea creates and moves to the idea branch, editing notes.txt and committing with git commit -am stacks that commit only on idea. To merge, first move to main, the receiving side, with git switch main, then run git merge idea so idea's commit comes into main. main has no new commits in the meantime, so Git does a fast-forward merge, simply moving main up to the commit idea points to. Even if you edit the file before creating the branch, uncommitted edits follow you to the new branch, so the order with echo first also works. On the other hand, running git merge idea while still on idea only prints "Already up to date." and main stays as it was. When an AI says "merge the work branch into main", first check your current branch (marked *) with git branch.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"`,choices:[`git switch main`,`git commit -am "Add task"`,`git switch -c idea`,`git merge idea`,`echo "go to the bank" >> notes.txt`]},"git-branch-03@v3":{title:`Merge that left main unchanged`,prompt:`You tried to bring the idea branch's work into main. The last line shows the current branch's commit messages and then the branch list, but "Add task" was not in main's history. Choose the line that must be fixed. This repository's default branch is main.`,hints:[`Follow which branch the "Add task" commit was stacked on, and where main needed to bring it in from.`,`git merge name brings the branch with that name into the current branch. Naming the current branch itself leaves nothing to bring in.`],explanation:`Lines 7-9 stack the "Add task" commit on the idea branch, and line 10 moves to main, the receiving side. But git merge main on line 11 asks to merge main into the current branch, main itself, so it only prints "Already up to date." and brings in nothing. git merge must be followed by the name of the branch to bring in, so changing line 11 to git merge idea brings idea's commit into main and "Add task" appears in the history on the last line. Deleting line 9 leaves the edit uncommitted; it just follows you to main and is not recorded in the history, and deleting line 7 means you worked directly on main without idea. Reading git merge X as "bring X into the current branch" keeps the direction straight. If an AI's instructions say "merge idea into main", it means run git merge idea while on main.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c idea
echo "go to the bank" >> notes.txt
git commit -am "Add task"
git switch main
git merge main
git log --format=%s; git branch`,choice_feedback:{10:`Did you think you have to stay on idea to merge it?`,9:`Did you think commit -am failed to commit the newly appended line?`,7:`Did you think work done after switch -c is not stacked on idea?`}},"git-branch-04@v2":{title:`Keeping the sale price after a conflict`,prompt:`main and the sale branch edited the same line, so git merge sale hit a conflict, and price.txt now looks as shown in the comments. You decided to keep the sale branch's value. Select all commands that, placed in the blank, make the last cat show only the sale value. This repository's default branch is main.`,hints:[`In the conflict markers, first work out which branch's value lies between <<<<<<< HEAD and =======, and which lies between ======= and >>>>>>> sale.`,`During a merge, ours is the current branch (HEAD, here main) and theirs is the branch being merged in (sale). Adding the file with the markers still in it commits the markers too.`],explanation:`Both branches changed the same line differently, so Git could not choose one and wrote both values into price.txt with conflict markers. From <<<<<<< HEAD to ======= is the current branch main's value (1200), and from ======= to >>>>>>> sale is the incoming sale value (800). git checkout --theirs price.txt replaces the file with the incoming side, sale's version, and echo "apple: 800" > price.txt rewrites the file directly with the content you want, so both leave only 800 after the commit. --ours keeps main's 1200, and git merge --abort cancels the merge, which also goes back to 1200. If you git add without removing the markers, the <<<<<<< lines are committed as they are, so after resolving a conflict always check with cat or git diff that no markers remain.`,code:`# ~/shop/  ← current directory
# └── price.txt
# price.txt contents:
#   apple: 1000
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c sale
echo "apple: 800" > price.txt
git commit -am "Sale price"
git switch main
echo "apple: 1200" > price.txt
git commit -am "Price increase"
git merge sale
# price.txt after the conflict:
# <<<<<<< HEAD
# apple: 1200
# =======
# apple: 800
# >>>>>>> sale
____
git commit -am "Merge"
cat price.txt`,choices:[`git merge --abort`,`echo "apple: 800" > price.txt`,`git add price.txt`,`git checkout --theirs price.txt`,`git checkout --ours price.txt`],option_explanations:[`It cancels the merge and returns to main's value from before the merge, so the last cat shows apple: 1200.`,`It rewrites the conflicted price.txt directly with the wanted content, so only apple: 800 remains after the commit.`,`It adds the file without removing the markers, so all five lines from <<<<<<< HEAD to >>>>>>> sale are committed.`,`During a merge, theirs is the incoming sale branch, so price.txt becomes sale's apple: 800 and is committed.`,`ours is the current branch main, so price.txt becomes main's apple: 1200 and is committed.`]},"git-remote-01@v2":{title:`Files kept out by .gitignore`,prompt:`Choose the output of the last command when the commands below run in order.`,hints:[`Work out which file names each of the two lines in .gitignore matches, and how the .gitignore file itself shows up.`,`New files matching a name or a pattern with * in .gitignore do not appear in git status. .gitignore itself is a new file that should be committed.`],explanation:`.gitignore is a file that lists names for Git to ignore, one per line. Here it lists .env and *.log, so .env and app.log, which ends in .log, do not appear in git status. * is a pattern meaning any characters, so it matches not just a file literally named *.log but app.log, error.log and so on. Ignore rules apply as soon as they are written in .gitignore, so there is no need to wait for a commit. .gitignore itself, however, is an ordinary file, so it shows up as a new file (??) and should be committed so the same rules apply in other people's repositories too. When an AI tells you to put secret values in .env, check that .gitignore lists .env before the first commit.`,code:`# ~/app/  ← current directory
# ├── README.md
# └── main.py
# Current directory is a git repository.
# Committed above files as "First commit"
echo ".env" > .gitignore
echo "*.log" >> .gitignore
echo "API_KEY=test" > .env
echo "start" > app.log
echo "print(1)" > util.py
git status --short`,choice_feedback:{"?? util.py":`Did you think .gitignore hides itself too?`,"?? .env\n?? .gitignore\n?? app.log\n?? util.py":`Did you think .gitignore takes effect only after it is committed?`,"?? .gitignore\n?? app.log\n?? util.py":`Did you think *.log means only a file literally named *.log?`}},"git-remote-02@v2":{title:`Cloning a whole repository`,prompt:`Choose the output of the last command when the commands below run in order.`,hints:[`Think about whether the copy folder contains only the files or the commit history as well.`,`git clone copies the source repository's files and all its commit history into a new folder, and remembers the source under the name origin. git log shows the newest commit first.`],explanation:`git clone shop copy copies the whole shop repository into a new folder called copy. Not just the files but the history of both commits, "First commit" and "Add task", comes along, so running git log --format=%s in copy shows "Add task" and then "First commit", newest first. The copy remembers where the source is under the name origin and uses it when git pull fetches new commits from the source and when git push uploads your commits (check with git remote -v). In practice you clone a server address such as GitHub, but it works the same way. When an AI says "clone the repository", you can check with git log inside the received folder that the history came along.`,code:`# ~/
# └── shop/  ← current directory
#     └── notes.txt
# shop/notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"
echo "go to the bank" >> notes.txt
git commit -am "Add task"
cd ~
git clone shop copy
cd copy
git log --format=%s`,choices:[`fatal: your current branch 'main' does not have any commits yet`,`Add task
First commit`,`First commit
Add task`,`Add task`],answer:`Add task
First commit`,choice_feedback:{"할 일 추가":`Did you think clone brings only the last commit?`,"fatal: your current branch 'main' does not have any commits yet":`Did you think clone copies only the files and leaves the history empty?`,"첫 기록\n할 일 추가":`Did you think git log shows the oldest commit first?`}},"git-remote-03@v3":{title:`Tracked .env still showing up`,prompt:`You wanted Git to stop tracking the committed .env and to commit the ignore rule (.gitignore) along with it, while keeping the .env file on your computer. The last line shows the status and then the list of files Git tracks; after you edited .env, the first line still showed " M .env" and .env was still in the list. Choose the line that must be fixed.`,hints:[`.env was already committed before it was written into .gitignore. Think about whether .gitignore has any effect on a file that is already tracked.`,`.gitignore affects only new files that are not tracked yet. A file that is already tracked must be taken out of Git's tracked list while the file on your computer stays.`],explanation:`.env is a file Git already tracks, committed in "First commit". .gitignore ignores only new files that are not tracked yet, so even after line 8 lists .env, changes to .env keep showing. git restore --staged .env on line 9 takes changes off the stage, but nothing of .env is staged, so it does nothing. Changing line 9 to git rm --cached .env removes .env from Git's tracking in the next commit (thanks to --cached, the file on your computer stays), and from then on .gitignore applies, so editing .env no longer shows in git status and .env drops out of the tracked list. Deleting line 12 makes the status look clean, but .env stays in the tracked list. git rm .env without --cached deletes the file on your computer too, so be careful. A secret value that was already committed remains in the history, so if it was a real key, replacing the key is the safe choice.`,code:`# ~/app/  ← current directory
# ├── .env
# └── main.py
# .env contents:
#   API_KEY=test-1
# Current directory is a git repository.
# Committed above files as "First commit"
echo ".env" > .gitignore
git restore --staged .env
git add .gitignore
git commit -m "Ignore secret file"
echo "API_KEY=real-9" > .env
git status --short; git ls-files`,choice_feedback:{8:`Did you think .env was written into .gitignore the wrong way?`,12:`Did you think removing just the line that edits .env makes Git stop tracking .env?`,10:`Did you think adding .gitignore puts .env back on the stage as well?`}},"git-remote-04@v2":{title:`Pushing after a teammate got there first`,prompt:`A teammate pushed a commit to the server (server.git) first. You want to commit the new mine.txt and push it to the server. Arrange all four lines below in order so that both the teammate's work and yours end up on the server. This repository's default branch is main.`,hints:[`Think about what happens to git push when the server has a teammate's commit you have not received yet, and when you are able to pull.`,`push is accepted only when your commits can be attached to the end of the server's history. pull --rebase fetches the server's new commits and restacks your commits on top, and it stops if there are uncommitted staged changes.`],explanation:`The server already has the teammate's "Teammate work", so its history has diverged from your repository's, and if you push right away the server refuses with "! [rejected] ... (fetch first)". So first commit your work with add and commit, then run git pull --rebase origin main to fetch the teammate's commit and restack your commit on top of it, and push with git push origin main. The server's history then reads, newest first, "My work", "Teammate work", "First commit". mine.txt is still an untracked new file, so the order with pull first also works, but if you only add and then pull, pull --rebase stops because of the uncommitted change. Recent versions of Git stop with "Need to specify how to reconcile divergent branches" when a git pull with no method chosen meets diverged histories, so if an AI told you only git pull, choose --rebase or --no-rebase (merge) when you run it. Using git push --force because the push was refused makes the teammate's commit disappear from the server.`,code:`# ~/
# └── app/  ← current directory
#     └── notes.txt
# Current directory is a git repository.
# Committed above files as "First commit"
git clone --bare . ~/server.git
git remote add origin ~/server.git
# A teammate pushes to the server first
git clone ~/server.git ~/team
cd ~/team
echo "teammate" > team.txt
git add team.txt
git commit -m "Teammate work"
git push
cd ~/app
echo "me" > mine.txt`,choices:[`git pull --rebase origin main`,`git push origin main`,`git commit -m "My work"`,`git add mine.txt`]},"git-status-05@v1":{title:`Hidden folder made by git init`,prompt:`Choose the output of the last command when the commands below run in order.`,hints:[`ls -a also shows hidden entries whose names start with a dot. Think about what git init creates.`,`git init turns the current folder into a repository and creates one hidden folder to hold its history.`],explanation:`git init turns the current folder (notes) into a Git repository and creates the hidden folder .git, which will hold the commit history and settings from now on. Its name starts with a dot, so plain ls does not show it, but ls -a shows hidden entries too, so ., .., .git and todo.txt appear. todo.txt is unchanged and nothing has been committed yet. git init does not create .gitignore; you create it yourself when you need it. Deleting the .git folder erases the repository's entire history, so if an AI tells you to delete .git to "recreate the repository", read it as losing your history.`,code:`# ~/notes/  ← current directory
# └── todo.txt
git init
ls -a`,choice_feedback:{"todo.txt":`Did you think ls -a, like plain ls, does not show hidden entries?`,".  ..  todo.txt":`Did you think git init does not create any folder?`,".  ..  .git  .gitignore  todo.txt":`Did you think git init also creates .gitignore?`}},"git-diff-05@v1":{title:`Reading a to-do list diff`,prompt:`An AI gave you change.diff to add a line to the to-do list. After applying it with the commands below, choose the output of the last command.`,hints:[`Sort the diff's lines by their leading symbol: --- and +++ lines, lines starting with a space, and lines starting with +.`,`--- and +++ lines are a header naming the files, and lines starting with a space are unchanged context.`],explanation:`The first two lines of the diff, --- a/todo.txt and +++ b/todo.txt, are a header giving the file names before and after the change, not file contents. @@ -1,2 +1,3 @@ marks the range: 2 lines from line 1 before the change become 3 lines from line 1 after. The lines starting with a space (buy milk, exercise) are context lines that stay as they are, and only see a doctor, marked +, is inserted at that spot. So after applying, the file has three lines: buy milk, see a doctor, exercise. When reading a diff from an AI, set aside the header and context lines and treat only the - and + lines as actual changes.`,code:`# ~/memo/  ← current directory
# ├── change.diff
# └── todo.txt
# todo.txt contents:
#   buy milk
#   exercise
# change.diff contents:
#   --- a/todo.txt
#   +++ b/todo.txt
#   @@ -1,2 +1,3 @@
#    buy milk
#   +see a doctor
#    exercise
git apply change.diff
cat todo.txt`,choices:[`buy milk
exercise
see a doctor`,`--- a/todo.txt
+++ b/todo.txt
buy milk
see a doctor
exercise`,`buy milk
see a doctor
exercise`,`buy milk
buy milk
see a doctor
exercise
exercise`],answer:`buy milk
see a doctor
exercise`,choice_feedback:{"--- a/todo.txt\n+++ b/todo.txt\n우유 사기\n병원 가기\n운동하기":`Did you think the --- and +++ lines are content that goes into the file?`,"우유 사기\n운동하기\n병원 가기":`Did you think a + line is always added at the end of the file?`,"우유 사기\n우유 사기\n병원 가기\n운동하기\n운동하기":`Did you think context lines starting with a space are added again too?`}},"git-status-06@v1":{title:`Edited again after git add`,prompt:`Choose the output of the last command when the commands below run in order.`,hints:[`Separate where the contents at the moment of git add are, and where the line added afterwards is.`,`In --short, the first column is the stage and the second is the working folder. Even for the same file, the two can differ.`],explanation:`In git status --short, the first column is the stage and the second the working folder. The contents at the moment git add ran (up to print(2)) are on the stage, so the first column gets M, and print(3), appended afterwards and not added yet, gives the second column an M too. Committing in this state records only up to print(2) and leaves print(3) in the working folder. If an AI edited a file further and part of it was missing from the commit, check these two columns first. AM is what you see when a new file added for the first time is edited again.`,code:`# ~/app/  ← current directory
# └── main.py
# main.py contents:
#   print(1)
# Current directory is a git repository.
# Committed above files as "First commit"
echo "print(2)" >> main.py
git add main.py
echo "print(3)" >> main.py
git status --short`,choice_feedback:{" M main.py":`Did you think editing again after add cancels the add?`,"M  main.py":`Did you think that after one git add, later edits are put on the stage automatically?`,"AM main.py":`Did you think every added file is marked A?`}},"git-status-07@v1":{title:`Staging only main.py among three changes`,prompt:`An AI edited main.py and config.py and also created debug.log. You want only the change to main.py in this commit. Select all commands that, placed in the blank, stage only main.py, leaving config.py edited and debug.log untracked.`,hints:[`Make a table of the three files, main.py, config.py and debug.log, and mark which ones each command puts on the stage.`,`. and -A stage everything, including new files. The shell expands *.py into file names first. restore --staged takes only the named files off the stage.`],explanation:`git add main.py stages only the named file. Staging everything with git add -A and then taking two files off with git restore --staged gives the same result. restore --staged only takes files off the stage, so the edits stay in the working folder. git add . stages every change and new file under the current folder, so debug.log goes in too, and the command that takes off only debug.log leaves config.py staged. git add *.py expands to every file whose name ends in .py, so config.py goes in as well. Even when an AI suggests git add ., check what was staged with git status --short before committing.`,code:`# ~/app/  ← current directory
# ├── config.py
# └── main.py
# config.py contents:
#   DEBUG = False
# main.py contents:
#   print(1)
# Current directory is a git repository.
# Committed above files as "First commit"
echo "DEBUG = True" > config.py
echo "print(2)" > main.py
echo "log" > debug.log
____
git status --short`,option_explanations:[`It stages only the named main.py, leaving config.py edited and debug.log untracked.`,`It stages every change and new file under the current folder, so config.py and debug.log go onto the stage too.`,`It stages everything and then takes only debug.log off, so config.py stays staged.`,`*.py expands to every file ending in .py, so config.py is staged along with main.py.`,`It stages everything, then takes two files off the stage only, so config.py is back to edited and debug.log to untracked.`]},"git-commit-05@v2":{title:`Folding a forgotten file into the last commit`,prompt:`You wanted to include extra.py, which you had forgotten, in the commit you just made, "Add feature". The last line shows the list of commit messages and then the names of the files in the last commit, but "Add feature" appeared twice. Choose the line to fix so that the file is merged into the last commit without adding a commit.`,hints:[`See which line added one more commit to the history, and how that line handles what is on the stage.`,`git commit creates a new commit every time it runs. There is a separate option that rewrites the last commit.`],explanation:`After line 8 creates the "Add feature" commit, git commit -m on line 11 makes one more commit from extra.py on the stage. So the same message appears twice and the last commit contains only extra.py. Changing line 11 to git commit --amend --no-edit merges what is on the stage into the last commit, so without increasing the number of commits, the last commit contains both the change to main.py and extra.py (--no-edit keeps the message). Deleting line 9 or 10 keeps the commit count the same, but extra.py does not get into the commit. Leave the "Add feature" commit from line 8 as already made and fix the line that should merge extra.py into it. --amend replaces the last commit with a new one, so do not use it on commits already shared with others.`,code:`# ~/app/  ← current directory
# └── main.py
# main.py contents:
#   print(1)
# Current directory is a git repository.
# Committed above files as "First commit"
echo "print(2)" >> main.py
git commit -am "Add feature"
echo "x = 1" > extra.py
git add extra.py
git commit -m "Add feature"
git log --format=%s; git show --name-only --format= HEAD`,choice_feedback:{10:`Did you think git add also makes a commit when it puts the file on the stage?`,9:`Did you think extra.py being created too late is why a commit was added?`,12:`Did you think there is only one commit and git log just showed the same message twice?`}},"git-commit-06@v1":{title:`Splitting two edits into two commits`,prompt:`You edited main.py and config.py at the same time. You want main.py in an "Add feature" commit and config.py in a separate "Change config" commit, with the history reading "Change config" then "Add feature" from the top. Arrange all four lines below in order.`,hints:[`First settle the order in which git log shows commits, then think about when the commit that goes on top must be made.`,`commit turns everything on the stage into one commit. To split by file, add and commit must alternate.`],explanation:`git commit turns everything on the stage at that moment into a single commit. So to split files one by one, you must alternate add and commit. git log shows the newest first, so "Change config", which goes at the top of the history, is committed last. In other words, stage main.py and commit it as "Add feature", then stage config.py and commit it as "Change config". If you add both first, the first commit contains both files and the second commit fails because there is nothing to commit. If an AI edited many files at once, splitting them like this makes it easy to undo just one change later.`,code:`# ~/app/  ← current directory
# ├── config.py
# └── main.py
# config.py contents:
#   DEBUG = False
# main.py contents:
#   print(1)
# Current directory is a git repository.
# Committed above files as "First commit"
echo "print(2)" >> main.py
echo "DEBUG = True" > config.py`,choices:[`git commit -m "Change config"`,`git add main.py`,`git commit -m "Add feature"`,`git add config.py`]},"git-diff-06@v1":{title:`Skimming an AI's edits with --stat`,prompt:`An AI has just edited several files. Choose the output of the last command when the commands below run in order. --stat is an option that summarizes the number of changed lines per file.`,hints:[`For each of the three files, work out whether Git already tracks it and which lines changed how.`,`Editing one line counts in a diff as removing the old line and adding a new one. Untracked new files do not appear in git diff.`],explanation:`git diff compares only changes to files Git already tracks, so the newly created c.py does not appear. a.py gained one line and shows 1 +. b.py changed y = 1 to y = 9, and Git counts editing one line as one old line removed and one new line added, shown as 2 +-. So the total is 2 files, 2 lines inserted and 1 line deleted. When an AI has edited many files, skim the scope first with --stat and look closely only at files that changed more than expected for a quick check. To see new files too, also check git status --short.`,code:`# ~/app/  ← current directory
# ├── a.py
# └── b.py
# a.py contents:
#   x = 1
# b.py contents:
#   y = 1
#   z = 2
# Current directory is a git repository.
# Committed above files as "First commit"
echo "x2 = 2" >> a.py
printf 'y = 9\\nz = 2\\n' > b.py
echo "new file" > c.py
git diff --stat`,choice_feedback:{" a.py | 1 +\n b.py | 1 +\n 2 files changed, 2 insertions(+)":`Did you think editing a line counts only as one line added?`," b.py | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)":`Did you think adding a line at the end of a file does not count as a change?`," a.py | 1 +\n b.py | 2 +-\n c.py | 1 +\n 3 files changed, 3 insertions(+), 1 deletion(-)":`Did you think newly created files appear in git diff too?`}},"git-diff-07@v1":{title:`Seeing only the staged tax line`,prompt:`You added a tax line to price.txt and ran git add, then added a shipping line as well. You want to see only the added lines that will actually go into the next commit. Select all commands that, placed in the blank, make the last command show only the single line "+tax: 10%". grep keeps only lines starting with + and drops the file name line (+++).`,hints:[`First write down how far the tax line and the shipping line each got: commit, stage or working folder.`,`git diff compares the stage with the working folder, --staged the last commit with the stage, and HEAD the last commit with the working folder.`],explanation:`What goes into the next commit is what is on the stage. git diff --staged compares the last commit with the stage and shows only the tax line, and --cached is the same option as --staged. Plain git diff compares the stage with the working folder and shows only the shipping line, which has not been added yet, and git diff HEAD compares the last commit with the working folder and shows both lines. git show shows what the last commit changed, so +apple: 1000 from "First commit" appears. Before handing a commit to an AI, check what is actually staged with git diff --staged.`,code:`# ~/shop/  ← current directory
# └── price.txt
# price.txt contents:
#   apple: 1000
# Current directory is a git repository.
# Committed above files as "First commit"
echo "tax: 10%" >> price.txt
git add price.txt
echo "shipping: 3000" >> price.txt
____ | grep "^+" | grep -v "^+++"`,option_explanations:[`Plain git diff compares the stage with the working folder, so it shows only +shipping: 3000, which is not added yet.`,`It shows what the last commit changed, so +apple: 1000, added by First commit, appears.`,`It compares the last commit with the stage, so it shows only the added +tax: 10%; the shipping line added later is left out.`,`It compares the last commit with the working folder, so both +tax: 10% and +shipping: 3000 appear.`,`--cached is the same option as --staged, so it compares the last commit with the stage and shows only +tax: 10%.`]},"git-undo-05@v1":{title:`Undoing only the last commit with --soft`,prompt:`Choose the output of the last command when the commands below run in order. HEAD~1 is the commit right before the current one.`,hints:[`Think about where the edit remains after reset: in a commit, on the stage, or in the working folder.`,`--soft moves only the branch, reset without options also resets the stage, and --hard resets the working folder too.`],explanation:`git reset --soft HEAD~1 moves only the branch back one commit and leaves the stage and the working folder as they are. The edit that was in the commit stays on the stage, so the first column gets M. git reset HEAD~1 without options (--mixed) also clears the stage, giving " M", and --hard also overwrites the working folder, so the edit disappears and nothing is printed. When only the commit message was wrong or you want to regroup commits, --soft is the safe choice. When an AI suggests reset, first check which option it uses.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"
echo "go to the bank" >> notes.txt
git commit -am "Add task"
git reset --soft HEAD~1
git status --short`,choices:[`(no output)`,`MM notes.txt`,` M notes.txt`,`M  notes.txt`],answer:`M  notes.txt`,choice_feedback:{"(출력 없음)":`Did you think reset always makes the committed edit disappear too?`,"MM notes.txt":`Did you think --soft keeps the stage but restores notes.txt in the working folder to its pre-commit contents?`," M notes.txt":`Did you think --soft also clears the stage when it undoes the commit?`}},"git-undo-06@v1":{title:`Restoring one file from the previous commit`,prompt:`In the last commit, "Edit", you changed both notes.txt and plan.txt, but you want to restore only notes.txt to its contents in the commit before. The edit to plan.txt and the commit history must stay as they are. Select all commands that do this when placed in the blank.`,hints:[`For each command, separate whether it changes file contents or commit history, and how far it reaches.`,`Without --source, restore restores from the stage. revert and reset --hard deal with a whole commit, not a single file.`],explanation:`git restore --source=HEAD~1 notes.txt and git checkout HEAD~1 -- notes.txt bring back only the contents of notes.txt from the previous commit. git show HEAD~1:notes.txt > notes.txt also writes those contents over the file, with the same result. None of the three touches plan.txt or the commit history. git revert --no-edit HEAD creates a new commit that applies the whole last commit in reverse, undoing plan.txt's edit too. git reset --hard HEAD~1 removes the commit itself and restores both files. Plain git restore notes.txt restores from the stage, but since everything was already committed there is nothing to change. When an AI suggests --hard, first consider whether restoring just one file would do.`,code:`# ~/memo/  ← current directory
# ├── notes.txt
# └── plan.txt
# notes.txt contents:
#   amount: 1000
# plan.txt contents:
#   Mon: report
# Current directory is a git repository.
# Committed above files as "First commit"
echo "amount: 9999" > notes.txt
echo "Tue: meeting" >> plan.txt
git commit -am "Edit"
____`,option_explanations:[`--source=HEAD~1 brings back only notes.txt from the previous commit, so it becomes amount: 1000; plan.txt and history stay.`,`A new commit, Revert "Edit", applies the whole last commit in reverse, so plan.txt's Tue: meeting disappears too.`,`It prints the previous commit's notes.txt, amount: 1000, over the file, so plan.txt and the history stay.`,`It restores from the stage, but everything is committed, so nothing changes and notes.txt stays amount: 9999.`,`Given HEAD~1 and notes.txt after --, it brings back only that file as amount: 1000; plan.txt and history stay.`,`It removes the Edit commit itself and restores both files, leaving only First commit and only Mon: report in plan.txt.`]},"git-branch-05@v1":{title:`Switching branches before committing`,prompt:`Choose the output of the last command when the commands below run in order. This repository's default branch is main.`,hints:[`First check whether "go to the bank" was committed, then think about where an uncommitted edit lives.`,`A branch points to a commit. Uncommitted edits stay in the working folder even when you switch branches.`],explanation:`Uncommitted edits belong to no branch and stay in the working folder. So notes.txt, edited on idea, comes along to main still edited, and since it has not been added, the second column gets M. To keep the edit only on idea, commit it before switching. When the edit overlaps with the target branch's contents and could be lost, Git refuses the git switch itself. When an AI tells you to switch branches, first check for leftover edits with git status --short.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c idea
echo "go to the bank" >> notes.txt
git switch main
git status --short`,choices:[`(no output)`,` M notes.txt`,`?? notes.txt`,`M  notes.txt`],answer:` M notes.txt`,choice_feedback:{"(출력 없음)":`Did you think the edit was saved on the idea branch and disappears when you move to main?`,"?? notes.txt":`Did you think switching branches turns the file into one Git has never seen?`,"M  notes.txt":`Did you think switching branches puts the edit on the stage automatically?`}},"git-branch-06@v1":{title:`Updating feature from main before merging`,prompt:`While you were working on feature, a "Fix bug" commit appeared on main. You want to bring main's fix into feature first, then merge feature into main, and end up on the main branch. Arrange all four lines below in order. This repository's default branch is main.`,hints:[`Next to each line, write which branch you are on at the moment it runs.`,`The name after git merge is the branch to bring in. Move to the receiving branch first.`],explanation:`git merge X brings X into the current branch. When the code above finishes you are on main, so first move with git switch feature and bring the bug fix into feature with git merge main. Then return with git switch main and merge with git merge feature; both branches then have fix.txt and feature.txt, and you end up on main (--no-edit skips the message editor). If you run merge without switching branches first, the receiving and giving sides are swapped. Bringing main's changes into feature first means that if a conflict occurs you can resolve it on feature, which keeps main safe.`,code:`# ~/app/  ← current directory
# └── notes.txt
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c feature
echo "feature" > feature.txt
git add feature.txt
git commit -m "Add feature"
git switch main
echo "fix" > fix.txt
git add fix.txt
git commit -m "Fix bug"`},"git-remote-05@v1":{title:`Status marker after git fetch`,prompt:`After a teammate pushed a commit to the server (server.git), you ran git fetch in your repository. Choose the output of the last command when the commands below run in order. The first line of git status -sb briefly shows the difference between the current branch and the server branch. This repository's default branch is main.`,hints:[`Think about how far the teammate's commit has come by now and whether your main branch has it.`,`fetch only downloads the server history and moves origin/main; it does not move your branch. behind is the number of commits you do not have yet.`],explanation:`git fetch downloads the server's new commits and moves only origin/main forward, leaving your main branch and working folder as they are. So your main is one commit behind origin/main and shows [behind 1]. When you have commits you have not pushed, it shows [ahead 1], and when both sides have new commits, it shows [ahead 1, behind 1]. To actually get the files, you also need git pull or git merge origin/main. The reason an AI suggests fetch before you start work is that it lets you see the difference first like this, without touching your files.`,code:`# ~/
# └── app/  ← current directory
#     └── notes.txt
# Current directory is a git repository.
# Committed above files as "First commit"
git clone --bare . ~/server.git
git remote add origin ~/server.git
git push -u origin main
# A teammate pushes to the server
git clone ~/server.git ~/team
cd ~/team
echo "teammate" > team.txt
git add team.txt
git commit -m "Teammate work"
git push
cd ~/app
git fetch
git status -sb`,choice_feedback:{"## main...origin/main [ahead 1]":`Did you think ahead means the server is ahead of you?`,"## main...origin/main":`Did you think fetch also updates your branch, so the difference disappears?`,"## main...origin/main [ahead 1, behind 1]":`Did you think commits you pushed earlier also count as commits you are ahead by?`}},"git-remote-06@v1":{title:`Getting a teammate's file without losing your commit`,prompt:`A teammate pushed team.txt to the server, and you committed mine.txt but have not pushed it yet. Select all commands for the blank that bring team.txt into your working folder without losing your commit. This repository's default branch is main.`,hints:[`For each command, judge separately whether team.txt appears in your working folder and whether your commit remains.`,`Combining diverged histories takes a rebase or a merge. fetch only downloads, and reset --hard overwrites your branch with that commit.`],explanation:`Your history and the server's have diverged, so you need a command that combines them. git pull --rebase restacks your commit on top of the server's commits, and git pull --no-rebase combines them with a merge commit (--no-edit skips the message editor). Either way, your working folder ends up with both team.txt and mine.txt. git fetch only downloads the server history, so the working folder stays the same. Following it with git reset --hard origin/main brings in team.txt, but your commit and mine.txt disappear. git push --force overwrites the teammate's commit on the server with your history, so the teammate's work disappears from the server; even if an AI suggests it, always double-check before using it.`,code:`# ~/
# └── app/  ← current directory
#     └── notes.txt
# Current directory is a git repository.
# Committed above files as "First commit"
git clone --bare . ~/server.git
git remote add origin ~/server.git
# A teammate pushes to the server first
git clone ~/server.git ~/team
cd ~/team
echo "teammate" > team.txt
git add team.txt
git commit -m "Teammate work"
git push
cd ~/app
echo "me" > mine.txt
git add mine.txt
git commit -m "My work"
____
ls`,option_explanations:[`It restacks My work on top of the server's Teammate work commit, so mine.txt and team.txt are both in the working folder.`,`It only downloads the server history and leaves the working folder alone, so ls shows mine.txt and notes.txt without team.txt.`,`Overwriting with origin/main brings team.txt, but the My work commit drops out of the history and mine.txt disappears.`,`It combines the two histories with a merge commit, skipping the editor with --no-edit, so mine.txt and team.txt both exist.`,`It overwrites the teammate's commit on the server with your history and fetches nothing, so ls shows mine.txt and notes.txt.`]},"git-stash-01@v1":{title:`File contents after git stash`,prompt:`Choose the output of the last command when the commands below run in order.`,hints:[`Think about whether "go to the bank" was committed and what state the working folder is in after git stash.`,`git stash puts uncommitted edits away and makes the working folder match the last commit.`],explanation:`git stash stores uncommitted edits in a separate place inside Git and returns the working folder to the last commit's state. So notes.txt has only the committed "buy milk". The stashed edit has not disappeared; you can get it back with git stash pop. Use it when it is too early to commit what you are doing but you need to switch branches or handle something urgent first. When an AI says "stash first", it means put your edits aside for a while.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"
echo "go to the bank" >> notes.txt
git stash
cat notes.txt`,choices:[`buy milk
go to the bank`,`go to the bank`,`buy milk`,`(no output)`],answer:`buy milk`,choice_feedback:{"우유 사기\n은행 가기":`Did you think git stash leaves the file alone and only notes the edit in a list?`,"은행 가기":`Did you think stashing leaves only the edited line in the file?`,"(출력 없음)":`Did you think stashing clears out the entire contents of the file?`}},"git-stash-02@v1":{title:`Stashing with an untracked new file`,prompt:`Choose the output of the last command when the commands below run in order.`,hints:[`First decide whether Git already tracks notes.txt and idea.txt.`,`git stash without options puts away only edits to tracked files. It does not touch untracked new files.`],explanation:`By default, git stash puts away only edits to files Git already tracks. The edit to notes.txt is stored and disappears, but idea.txt, never committed or added, stays and shows as ??. To put new files away as well, use git stash -u. If you were surprised that a new file an AI created was still there after stash, this is why.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   buy milk
# Current directory is a git repository.
# Committed above files as "First commit"
echo "go to the bank" >> notes.txt
echo "new memo" > idea.txt
git stash
git status --short`,choices:[`(no output)`,` M notes.txt
?? idea.txt`,` M notes.txt`,`?? idea.txt`],answer:`?? idea.txt`,choice_feedback:{"(출력 없음)":`Did you think git stash puts away everything, new files included?`," M notes.txt\n?? idea.txt":`Did you think stash only stores a copy without changing the files?`," M notes.txt":`Did you think stash puts away only new files and leaves edits in place?`}},"git-stash-03@v1":{title:`Finishing an urgent fix first`,prompt:`While editing notes.txt on the feature branch, you need to commit an urgent fix to main. Arrange all five lines below in order so that you commit "Urgent fix" on main and then return to feature to continue your edit. This repository's default branch is main.`,hints:[`Write down the branch at the moment each line runs and where the uncommitted edit is.`,`You cannot switch branches while an overlapping edit remains. Bring stashed edits back out after returning to the branch where you will continue them.`],explanation:`The uncommitted "in progress" overlaps with the "design" line, which main does not have, so if you run git switch main right away, Git refuses because the edit could be lost. So first put it away with git stash, move to main and commit the urgent fix. Then return to feature and run git stash pop so the stashed edit comes back where it belongs, on feature. Popping on main first would conflict with main's file. When you squeeze in something urgent, this is the order an AI usually suggests.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   base
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c feature
echo "design" >> notes.txt
git commit -am "Design"
echo "in progress" >> notes.txt`,choices:[`git switch feature`,`git stash`,`git stash pop`,`git switch main`,`echo "urgent" >> notes.txt && git commit -am "Urgent fix"`]},"git-stash-04@v2":{title:`Stashed work gone after coming back`,prompt:`You stashed your work to commit an urgent fix first, then came back to main to bring it back out. The last line shows main's commit messages and then the contents of notes.txt, but "in progress" is missing and the stash entry no longer exists either. Choose the line that must be fixed. This repository's default branch is main.`,hints:[`Follow, in order, which line stores the stashed edit and which line handles it, and how.`,`pop restores and removes from the list, apply restores and keeps it in the list, and drop removes without restoring.`],explanation:`git stash on line 8 only stored "in progress", and the stash list stays even when you switch branches or commit. commit -a on line 12 includes every edit to tracked files, so if line 8 had not stashed it, "in progress" would have been mixed into the urgent fix commit. The problem is line 14. git stash drop deletes the stored entry without restoring it. Changing it to git stash pop returns the edit to the working folder and removes that entry from the list. git stash apply returns it but also keeps it in the list. If a command an AI gave you contains drop or clear, it deletes stored edits, so always check before running it.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   base
# Current directory is a git repository.
# Committed above files as "First commit"
echo "in progress" >> notes.txt
git stash
git switch -c hotfix
echo "urgent" > fix.txt
git add fix.txt
git commit -am "Urgent fix"
git switch main
git stash drop
git log --format=%s; cat notes.txt`,choice_feedback:{8:`Did you think git stash erases the edit so it cannot be recovered?`,9:`Did you think creating a new branch ties the stash entry to that branch?`,13:`Did you think returning to main removes the stash entry along with the work done on the other branch?`,15:`Did you think cat should also show the stashed contents?`}},"git-conflict-01@v1":{title:`Merging two branches that changed one price`,prompt:`Choose the output of the last command when the commands below run in order. This repository's default branch is main.`,hints:[`Sort out which branch you are on when merge runs, and how the two branches changed the same line.`,`HEAD is the current branch. In the conflict markers, the upper part is the current branch and the part below ======= is the incoming branch's value.`],explanation:`When two branches change the same line differently and Git cannot decide which to keep, it writes both values into the file and leaves the choice to you. From <<<<<<< HEAD to ======= is the current branch's (main) value, and from ======= to >>>>>>> sale is the incoming branch's (sale) value. These markers are real file contents, so if you do not remove them, the program fails or the markers get committed as they are. If code an AI edited conflicts with yours, first read which side each of the two sections belongs to.`,code:`# ~/shop/  ← current directory
# └── price.txt
# price.txt contents:
#   apple: 1000
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c sale
echo "apple: 800" > price.txt
git commit -am "Sale price"
git switch main
echo "apple: 1200" > price.txt
git commit -am "Price increase"
git merge sale
cat price.txt`,choices:[`apple: 800`,`<<<<<<< HEAD
apple: 1200
=======
apple: 800
>>>>>>> sale`,`<<<<<<< HEAD
apple: 800
=======
apple: 1200
>>>>>>> sale`,`apple: 1200`],answer:`<<<<<<< HEAD
apple: 1200
=======
apple: 800
>>>>>>> sale`,choice_feedback:{"사과: 800":`Did you think Git picks the incoming branch's value on its own when there is a conflict?`,"<<<<<<< HEAD\n사과: 800\n=======\n사과: 1200\n>>>>>>> sale":`Did you think the incoming branch's value comes first, at the top?`,"사과: 1200":`Did you think the current branch's value simply stays when there is a conflict?`}},"git-conflict-02@v1":{title:`Short status of a conflicted price file`,prompt:`Choose the output of the last command when the commands below run in order. This repository's default branch is main.`,hints:[`Think about whether the merge has finished and whether price.txt was cleanly put on the stage.`,`M marks an ordinary edited file. First consider whether this file's merge has finished.`],explanation:`UU means both branches changed the file and it has not been merged yet (unmerged). Until you resolve the conflict and run git add, the file stays in this state and the merge remains unfinished. During a conflict, the two columns stand for the changes from the two branches being merged, not the stage and the working folder. After letting an AI resolve a conflict, check both that no UU remains in git status --short and that the file has no <<<<<<< markers. While UU remains, you cannot commit either.`,code:`# ~/shop/  ← current directory
# └── price.txt
# price.txt contents:
#   apple: 1000
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c sale
echo "apple: 800" > price.txt
git commit -am "Sale price"
git switch main
echo "apple: 1200" > price.txt
git commit -am "Price increase"
git merge sale
git status --short`,choices:[`UU price.txt`,`M  price.txt`,` M price.txt`,`(no output)`],answer:`UU price.txt`,choice_feedback:{"M  price.txt":`Did you think a conflicted file is put on the stage automatically?`," M price.txt":`Did you think a conflicted file is shown like an ordinary edit?`,"(출력 없음)":`Did you think a conflict cancels the merge, so nothing changed?`}},"git-conflict-03@v2":{title:`Conflict markers committed by mistake`,prompt:`Merging the sale branch caused a conflict. You meant to keep only the agreed "apple: 900" instead of the two prices and finish with a "Merge" commit, but the last line's output still showed the <<<<<<< markers. The last line shows the last commit's message and then the contents of price.txt. Choose the line that must be fixed. This repository's default branch is main.`,hints:[`Check which line created the conflict markers, and whether the code has a line that removes them.`,`Resolving a conflict means removing the markers from the file and keeping only the content you want. Work out which line in the code that must be finished before.`],explanation:`The merge on line 13 stopping with a conflict is normal behavior. The problem is line 14. git add only tells Git "I have resolved this file's conflict"; it does not remove the markers, so the contents with markers go onto the stage as they are and are recorded in the "Merge" commit on line 15. Only if line 14 first rewrites the file with the agreed content and then runs git add does the last line show "Merge" and "apple: 900". Adding an option that picks one side, such as -X theirs, to line 13 still cannot produce 900, because neither branch has it. Even after letting an AI handle a conflict, check with cat or git diff before committing that no <<<<<<< markers remain.`,code:`# ~/shop/  ← current directory
# └── price.txt
# price.txt contents:
#   apple: 1000
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c sale
echo "apple: 800" > price.txt
git commit -am "Sale price"
git switch main
echo "apple: 1200" > price.txt
git commit -am "Price increase"
git merge sale
git add price.txt
git commit -m "Merge"
git log -1 --format=%s; cat price.txt`,choice_feedback:{13:`Did you think git merge should not have left any markers?`,15:`Did you think that since the markers went into the commit, the commit line is the one to fix?`,12:`Did you think the commit on main that changed the same line must be removed first?`}},"git-conflict-04@v1":{title:`Calling off a conflicted merge`,prompt:`Merging the sale branch caused a conflict, and you have decided not to merge for now. Select all commands for the blank that go back to before the conflict, leaving price.txt with main's value and no merge in progress. This repository's default branch is main.`,hints:[`Judge separately whether the file's contents become main's value and whether the merge-in-progress state ends.`,`--abort cancels a stopped merge. --ours only picks the file contents and leaves the merge state as it is.`],explanation:`git merge --abort cancels the stopped merge and returns to the state before the merge started. git reset --hard HEAD also overwrites the working folder and the stage with the last commit, clearing the merge state. However, --hard also wipes uncommitted edits to other files, so --abort is safer. git checkout --ours only changes the file contents to main's value; the merge does not end, so UU remains, and git add marks the file, markers and all, as resolved. git restore stops with an error when used as is on an unmerged file. If an AI's conflict resolution gets tangled, remember that git merge --abort takes you back to the start.`,code:`# ~/shop/  ← current directory
# └── price.txt
# price.txt contents:
#   apple: 1000
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c sale
echo "apple: 800" > price.txt
git commit -am "Sale price"
git switch main
echo "apple: 1200" > price.txt
git commit -am "Price increase"
git merge sale
____`,option_explanations:[`It only changes the file to main's apple: 1200; the merge does not end, so UU price.txt remains.`,`It cancels the stopped merge and returns to the state before it started, so price.txt is apple: 1200 with no merge left.`,`It overwrites the working folder and stage with the last commit, Price increase, so it is apple: 1200 and the merge is gone.`,`It only marks the conflicted file as resolved, so the <<<<<<< markers remain and the merge is still in progress.`,`It fails with an error on an unmerged file and stops, so the conflict markers and UU price.txt remain.`]},"git-history-01@v1":{title:`Reading git show --stat`,prompt:`Choose the output of the last command when the commands below run in order. --stat shows the number of changed lines per file, and --format=%s shows only the commit message.`,hints:[`Think about how many commits git show displays, and which commit it is when you do not name one.`,`By default, git show displays only the last commit. Files that commit did not change do not appear.`],explanation:`Without a commit named, git show displays the last commit (HEAD). With --stat, it summarizes only the files that commit changed and their line counts. The last commit, "Edit b", only added a line to b.py, so a.py does not appear. To see the whole history, use git log. It is the quickest command for checking what an AI just committed.`,code:`# ~/app/  ← current directory
# ├── a.py
# └── b.py
# a.py contents:
#   x = 1
# b.py contents:
#   y = 1
# Current directory is a git repository.
# Committed above files as "First commit"
echo "x2 = 2" >> a.py
git commit -am "Edit a"
echo "y2 = 2" >> b.py
git commit -am "Edit b"
git show --stat --format=%s`,choices:[`Edit a

 a.py | 1 +
 1 file changed, 1 insertion(+)`,`Edit b

 a.py | 1 +
 b.py | 1 +
 2 files changed, 2 insertions(+)`,`Edit b

 b.py | 1 +
 1 file changed, 1 insertion(+)`,`Edit b
Edit a
First commit`],answer:`Edit b

 b.py | 1 +
 1 file changed, 1 insertion(+)`,choice_feedback:{"a 수정\n\n a.py | 1 +\n 1 file changed, 1 insertion(+)":`Did you think git show displays the earliest edit commit?`,"b 수정\n\n a.py | 1 +\n b.py | 1 +\n 2 files changed, 2 insertions(+)":`Did you think git show adds up all the changes made so far?`,"b 수정\na 수정\n첫 기록":`Did you think git show lists the history like git log?`}},"git-history-02@v1":{title:`Reading the commit:file notation`,prompt:`Choose the output of the last command when the commands below run in order.`,hints:[`Write the commits in time order and mark which commits HEAD and HEAD~1 are.`,`HEAD~1 is the commit right before the current one. git show commit:file shows the file's contents as stored in that commit.`],explanation:`git show commit:file only displays on screen the file contents stored in that commit; it does not change the working folder or the history. HEAD is the last commit, "Raise again", and HEAD~1 is the commit right before it, "Raise", so amount: 2000 appears. It is a safe way to check old contents before undoing anything. When an AI seems to have broken a file, you can use this command to see and compare the earlier contents.`,code:`# ~/memo/  ← current directory
# └── notes.txt
# notes.txt contents:
#   amount: 1000
# Current directory is a git repository.
# Committed above files as "First commit"
echo "amount: 2000" > notes.txt
git commit -am "Raise"
echo "amount: 3000" > notes.txt
git commit -am "Raise again"
git show HEAD~1:notes.txt`,choices:[`amount: 2000`,`amount: 1000`,`amount: 3000`,`amount: 1000
amount: 2000`],answer:`amount: 2000`,choice_feedback:{"금액: 1000":`Did you think HEAD~1 points to the very first commit?`,"금액: 3000":`Did you think git show displays the current file contents?`,"금액: 1000\n금액: 2000":`Did you think the contents of earlier commits pile up in the output?`}},"git-history-03@v1":{title:`Reading log --graph after a merge`,prompt:`Choose the output of the last command when the commands below run in order. --graph draws the relationships between commits with symbols on the left. This repository's default branch is main.`,hints:[`First write down the order in which the commits were made and which branch each was on.`,`The merge commit comes at the top and the commit before the split at the bottom. Commits on the two branches are drawn as two side-by-side lines that join at the merge commit.`],explanation:`--graph draws the relationships between commits with |, / and \\. feature and main split from "First commit", "Add feature" and "Fix bug" were stacked on each, and git merge created the "Merge" commit that joins the two lines. So reading from the bottom up, the line splits in two at the |/ just above "First commit" and joins into "Merge" at the |\\. However, the vertical order of commits on the two side-by-side lines can differ from the order they were made in. Here too, "Add feature" was made first but is drawn higher. It is the command to reach for when the history gets confusing after an AI has merged branches several times.`,code:`# ~/app/  ← current directory
# └── notes.txt
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c feature
echo "feature" > feature.txt
git add feature.txt
git commit -m "Add feature"
git switch main
echo "fix" > fix.txt
git add fix.txt
git commit -m "Fix bug"
git merge -m "Merge" feature
git log --graph --format=%s`,choices:[`* Merge
* Add feature
* Fix bug
* First commit`,`*   Merge
|\\
| * Add feature
* | Fix bug
|/
* First commit`,`* Merge
* Fix bug
* First commit`,`*   First commit
|\\
| * Add feature
* | Fix bug
|/
* Merge`],answer:`*   Merge
|\\
| * Add feature
* | Fix bug
|/
* First commit`,choice_feedback:{"* 병합\n* 기능 추가\n* 버그 수정\n* 첫 기록":`Did you think merging flattens the history into one line with no trace of the split?`,"* 병합\n* 버그 수정\n* 첫 기록":`Did you think merging drops the other branch's commits from the history?`,"*   첫 기록\n|\\\n| * 기능 추가\n* | 버그 수정\n|/\n* 병합":`Did you think the top of git log is the oldest commit?`}},"git-history-04@v1":{title:`Finding commits not yet merged into main`,prompt:`You want to see which commits on the feature branch have not been merged into main yet. Select all commands that, placed in the blank, print only the messages of commits that exist only on feature. This repository's default branch is main.`,hints:[`Make a table of the commits on each branch and first mark what is "only on feature".`,`A..B means the commits in B that are not in A. Reversing the direction changes the result.`],explanation:`A..B means "commits in B and not in A". main..feature shows "Feature two" and "Feature one", which are only on feature, newest first. ^main feature and feature --not main mean the same thing: leave out the commits that are on main. The reversed feature..main shows "Fix bug", which is only on main, and naming just a branch without a range shows that branch's whole history down to "First commit". Before merging a branch an AI made, use this range to check which commits will come in.`,code:`# ~/app/  ← current directory
# └── notes.txt
# Current directory is a git repository.
# Committed above files as "First commit"
git switch -c feature
echo "one" > one.txt
git add one.txt
git commit -m "Feature one"
echo "two" > two.txt
git add two.txt
git commit -m "Feature two"
git switch main
echo "fix" > fix.txt
git add fix.txt
git commit -m "Fix bug"
____`,option_explanations:[`Naming only the branch, with no range, shows feature's whole history: three commits down to First commit.`,`main..feature is commits on feature but not on main, so only Feature two and Feature one appear, newest first.`,`^main means leave out the commits on main, so Feature two and Feature one, which are only on feature, appear.`,`The reversed direction asks for commits on main but not on feature, so only Fix bug appears.`,`It leaves out the commits of main, given after --not, so Feature two and Feature one, only on feature, appear.`]},"git-stash-05@v1":{title:`Two new files, one staged and one not`,prompt:`Choose the output of the last command. The code runs fresh from the starting state shown.`,hints:[`Compare whether the same commands were run on the two new files.`,`Write down where each file was just before stash: on the stage, in the working folder, or untracked.`],explanation:`labels.txt is a new file, but it was added and is on the stage, so a plain stash includes it. The edit to manifest.txt is put away too. Only scratch.txt, never added, stays in the working folder and shows as ??. In echo, > writes a file and >> appends to the end of it.`,code:`# ~/dispatch/  ← current directory
# └── manifest.txt
# manifest.txt contents:
#   awaiting inspection
# Current directory is a git repository.
# Committed above files as "Shipping baseline"
echo "packed" >> manifest.txt
echo "shipping label" > labels.txt
git add labels.txt
echo "scratch math" > scratch.txt
git stash
git status --short`,choice_feedback:{"?? labels.txt\n?? scratch.txt":`Did you think recently created files are all untracked, added or not, and so are left out of the stash?`,"A  labels.txt\n?? scratch.txt":`Did you think stash puts away only working folder edits and leaves new files on the stage?`," M manifest.txt\n?? scratch.txt":`Did you think stash puts away only staged changes and leaves working folder edits to tracked files?`}},"git-stash-06@v2":{title:`Keeping a stash entry while reviewing`,prompt:`You want to bring the spec edits back into the working folder for review while still keeping one entry in the stash list. Select all commands that can go in the blank.`,hints:[`Check the two results, the spec file and the stash list, separately.`,`After each command, track two things: where the edit is and whether the stash entry still exists.`],explanation:`apply brings the edit back out and keeps the stash entry. Option 2, and option 4, which only lists the stash after applying, fit the goal. pop removes the entry when it succeeds, and drop removes it without bringing it out. Stashing again after pop takes the edit out of the working folder again, so nothing is left to review. git stash list only shows the stash list; it does not change working files or stash entries.`,code:`# ~/audit/  ← current directory
# └── spec.txt
# spec.txt contents:
#   draft
# Current directory is a git repository.
# Committed above files as "Review baseline"
echo "extra review" >> spec.txt
git stash push -m "review note"
____`,option_explanations:[`It brings out the extra review edit, but a successful pop removes the stash entry, so the stash list is empty.`,`apply brings the extra review edit into the working folder and keeps the review note entry in the list.`,`It removes the stash entry without bringing the edit out, so spec.txt stays draft and the stash list is empty.`,`apply brings the edit out and keeps the entry, and the list after it only displays, so the review note entry stays.`,`The popped edit is stashed again and leaves the working folder, so spec.txt is only draft and the list has a new WIP entry.`]},"git-stash-07@v3":{title:`Stash entries for two files`,prompt:`Use each of the four lines once and arrange them so that in the end spec.txt holds the spec original and the recheck, pack.txt holds only the pack original, and the stash list is empty.`,hints:[`Write down which file's edit should go into each of the two stash entries.`,`Track how the top of the list changes and what state the working folder is in after each command.`],explanation:`First stash the recheck edit to the spec file (2). With the working folder back to its original state, stash the temp packing edit separately (4). The most recent entry holds temp packing, so delete it with drop without bringing it out (3). Popping the remaining spec entry restores only the recheck, so spec.txt has the spec original and the recheck, pack.txt has only the pack original, and the stash list is empty (1).`,code:`# ~/handover/  ← current directory
# ├── spec.txt
# └── pack.txt
# spec.txt contents:
#   spec original
# pack.txt contents:
#   pack original
# Current directory is a git repository.
# Committed above files as "Handover baseline"
echo "recheck" >> spec.txt`,choices:[`git stash pop`,`git stash`,`git stash drop`,`echo "temp packing" >> pack.txt && git stash`]},"git-conflict-05@v1":{title:`Rewriting the body of a conflicted file`,prompt:`Choose the output of the last command. The default branch is main, and all commands run in the order shown.`,hints:[`Check where the body text changes and where the resolution state Git tracks changes.`,`Among the commands run after the merge stopped, look for one that updates the stage.`],explanation:`Even though the body was changed to re-review and the conflict markers are gone, add, which tells Git the conflict is resolved, has not run yet. So the status is UU. Editing the body, marking it resolved and making the merge commit are separate steps. In echo, > replaces the file's contents with the new value.`,code:`# ~/approval/  ← current directory
# └── decision.txt
# decision.txt contents:
#   on hold
# Current directory is a git repository.
# Committed above files as "Processing baseline"
git switch -c proposal
echo "approved" > decision.txt
git commit -am "Propose alternative"
git switch main
echo "rejected" > decision.txt
git commit -am "Confirm operating plan"
git merge proposal
echo "re-review" > decision.txt
git status --short`,choices:[`M  decision.txt`,`(no output)`,`UU decision.txt`,` M decision.txt`],answer:`UU decision.txt`,choice_feedback:{"M  decision.txt":`Did you think removing the conflict markers yourself puts the edit on the stage automatically?`,"(출력 없음)":`Did you think removing the markers cleans up both the content and the merge state, leaving the file clean?`," M decision.txt":`Did you think editing the body clears the conflict state and turns it into an ordinary unstaged edit?`}},"git-conflict-06@v1":{title:`Taking main's wording on an inspection branch`,prompt:`A merge of main into inspection has stopped. You need to keep only main's shipping wording and finish with an "Adopt operating plan" merge commit. Select all command groups that meet this goal. The default branch is main.`,hints:[`First check which branch you are on when merge runs.`,`For each group, track the chosen body, the resolution state and the last commit message separately.`],explanation:`The current branch when merge ran is inspection, so ours is the inspection policy and theirs is the incoming main's operating policy. Options 2 and 4 pick theirs, add it and then commit the merge. Option 1 keeps the opposite wording, and option 3 never marks the file resolved, so it cannot commit. Option 5 cancels the merge itself.`,code:`# ~/routing/  ← current directory
# └── rule.txt
# rule.txt contents:
#   hold shipping
# Current directory is a git repository.
# Committed above files as "Shipping policy"
git switch -c inspection
echo "ship after inspection" > rule.txt
git commit -am "Inspection policy"
git switch main
echo "ship immediately" > rule.txt
git commit -am "Operating policy"
git switch inspection
git merge main
____`,choices:[`git checkout --ours rule.txt
git add rule.txt
git commit -m "Adopt operating plan"`,`git restore --theirs rule.txt
git add rule.txt
git commit -m "Adopt operating plan"`,`git checkout --theirs rule.txt
git commit -m "Adopt operating plan"`,`git checkout --theirs rule.txt
git add rule.txt
git commit -m "Adopt operating plan"`,`git merge --abort`],option_explanations:[`inspection, where merge ran, is ours, so the Adopt operating plan commit is made keeping ship after inspection.`,`restore --theirs picks main's ship immediately, add marks it resolved, and the Adopt operating plan merge commit ends it.`,`It switches to ship immediately but skips add, so the commit stops; the latest stays Inspection policy and UU rule.txt remains.`,`checkout --theirs does not switch branches; it picks main's ship immediately for rule.txt, and add and commit finish the merge.`,`It cancels the merge itself and goes back to the start, so the latest commit is Inspection policy and rule.txt is unchanged.`]},"git-history-05@v1":{title:`Working file after a git show lookup`,prompt:`The last line runs two commands in order. Choose its output. The code runs fresh, and the file contents are exactly the starting state shown.`,hints:[`Check which location's file each of the two commands reads.`,`Separate the lines saved in the commit from the line appended only in the working folder after the commit, and consider whether the first command changes the file.`],explanation:`git show HEAD:report.txt only displays the last commit's full body, two lines; it does not change the working file. The cat that follows reads three lines, including the not-yet-committed unsent comment. Tell viewing commands apart from restoring ones. >> appends a line to the end of the file.`,code:`# ~/reviewcopy/  ← current directory
# └── report.txt
# report.txt contents:
#   tally started
# Current directory is a git repository.
# Committed above files as "Report draft"
echo "check done" >> report.txt
git commit -am "Record check"
echo "unsent comment" >> report.txt
git show HEAD:report.txt; cat report.txt`,choices:[`tally started
check done
tally started
check done`,`tally started
tally started
check done
unsent comment`,`tally started
check done
unsent comment
tally started
check done
unsent comment`,`tally started
check done
tally started
check done
unsent comment`],answer:`tally started
check done
tally started
check done
unsent comment`,choice_feedback:{"집계 시작\n검산 완료\n집계 시작\n검산 완료":`Did you think reading a committed file with git show also restores the working file to those contents?`,"집계 시작\n집계 시작\n검산 완료\n미제출 의견":`Did you think HEAD points to the repository's very first commit rather than the latest one?`,"집계 시작\n검산 완료\n미제출 의견\n집계 시작\n검산 완료\n미제출 의견":`Did you think git show HEAD also reads the uncommitted contents of the working file?`}},"git-history-06@v1":{title:`Range query after merging east`,prompt:`Choose the output of the two log commands on the last line, in order. The default branch is main.`,hints:[`Draw which commit main and east point to before and after the merge.`,`Remove the commits both sides share from the range, and work out the single-commit query separately.`],explanation:`main has no separate commits, so merging east is a fast-forward. main and east point to the same commit, so main..east has no commits left. Only the following log -1 prints Confirm east. Merging does not always create a separate merge commit.`,code:`# ~/shipment/  ← current directory
# └── route.txt
# route.txt contents:
#   route baseline
# Current directory is a git repository.
# Committed above files as "Dispatch draft"
git switch -c east
echo "east dispatch" >> route.txt
git commit -am "Confirm east"
git switch main
git merge east
git log --format=%s main..east; git log -1 --format=%s`,choices:[`Confirm east
Confirm east`,`Confirm east`,`Confirm east
Dispatch draft
Confirm east`,`Merge branch 'east'`],answer:`Confirm east`,choice_feedback:{"동부 확정\n동부 확정":`Did you think that after the merge, commits made on the feature branch still count as only on that branch?`,"동부 확정\n배차 초안\n동부 확정":`Did you think the range still prints east's whole history down to the shared commit?`,"Merge branch 'east'":`Did you think merge always makes a separate merge commit, even when main has no new commits?`}},"git-history-07@v1":{title:`Commits added after an earlier handoff`,prompt:`After merging everything up to Confirm trial into main, you added a safety fix on pilot. Now you want to see only the messages of pilot commits that are not in main yet. Select all commands for the blank. The default branch is main.`,hints:[`Separate the commits shared by the first merge from the commit added afterwards on one side only.`,`For each range expression, decide first which side is included and which is excluded, then remove the shared commits.`],explanation:`main has Plan baseline and Confirm trial, and pilot has one more after them, Apply safety. Options 2, 3 and 5 show only the commits that are on pilot but not on main. Option 1 also prints the commit already handed over and the first commit, and option 4 is the opposite direction, so it is empty. Option 6 shows Confirm trial, which is already on main.`,code:`# ~/handofflog/  ← current directory
# └── plan.txt
# plan.txt contents:
#   transport plan
# Current directory is a git repository.
# Committed above files as "Plan baseline"
git switch -c pilot
echo "trial run" >> plan.txt
git commit -am "Confirm trial"
git switch main
git merge pilot
git switch pilot
echo "safety fix" >> plan.txt
git commit -am "Apply safety"
____`,option_explanations:[`Without a range it shows pilot's whole history, including Confirm trial and Plan baseline, which are already on main.`,`main..pilot is commits on pilot but not on main, so only Apply safety, added after the merge, appears.`,`--not main leaves out Plan baseline and Confirm trial, reachable from main, so only Apply safety remains.`,`The opposite direction asks for commits on main but not on pilot; there are none, so nothing appears.`,`^main means leave out main's history, so only Apply safety, which is only on pilot, appears.`,`It shows only the latest commit main points to, so Confirm trial, already in main, appears.`]},"git-commit-07@v1":{title:`Closing out the receipt commit with --amend`,prompt:`receipt.txt is already on the stage. You want to append "packed" to release.txt, put both files into the last commit, Record receipt, and change that commit's message to "Confirm release". Arrange the four lines so that no new commit is stacked and the last line checks the history and both files.`,hints:[`Write down when receipt.txt and release.txt each go onto the stage.`,`Check what state must be on the stage before --amend runs, and when the inspection commands will see the final commit.`],explanation:`You must add release.txt after appending the line so that the new line goes onto the stage too (3→4). Together with receipt.txt, which is already staged, --amend replaces the last commit and also changes its message (1). Viewing at the end shows only two commits, the original Release draft and the replacement Confirm release, with the final contents of both files saved (2).`,code:`# ~/releasepack/  ← current directory
# └── release.txt
# release.txt contents:
#   awaiting release
# Current directory is a git repository.
# Committed above files as "Release draft"
echo "received" >> release.txt
git add release.txt
git commit -m "Record receipt"
echo "signature checked" > receipt.txt
git add receipt.txt`,choices:[`git commit --amend -m "Confirm release"`,`git log --format=%s; git show HEAD:release.txt; git show HEAD:receipt.txt`,`echo "packed" >> release.txt`,`git add release.txt`]},"git-conflict-08@v1":{title:`Short status after picking one side`,prompt:`The last line shows the short status and then the latest commit message. Choose its output. The default branch is main, and the code runs fresh from the starting state shown.`,hints:[`Compare the chosen body with the contents of the current branch's latest commit.`,`Track separately which command picks the body, which marks it resolved and which writes the commit.`],explanation:`The merge ran on main, so ours is on-site inspection. That content is the same as main's current commit. Once add marks it resolved, UU disappears, and since the body does not differ either, the short status is empty. But add does not create a commit, so the latest message is still Confirm operation. Do not conclude that a merge commit was made just because the short status is empty.`,code:`# ~/gate/  ← current directory
# └── rule.txt
# rule.txt contents:
#   transport draft
# Current directory is a git repository.
# Committed above files as "Register baseline"
git switch -c proposal
echo "separate inspection" > rule.txt
git commit -am "Propose inspection"
git switch main
echo "on-site inspection" > rule.txt
git commit -am "Confirm operation"
git merge proposal
git checkout --ours rule.txt
git add rule.txt
git status --short; git log -1 --format=%s`,choices:[`M  rule.txt
Confirm operation`,`UU rule.txt
Confirm operation`,`Confirm operation`,`Merge branch 'proposal'`],answer:`Confirm operation`,choice_feedback:{"M  rule.txt\n운영 확정":`Did you think marking a conflicted file resolved with add always leaves M in the short status?`,"UU rule.txt\n운영 확정":`Did you think UU stays even after add, until the merge commit is made?`,"Merge branch 'proposal'":`Did you think adding a conflicted file makes Git create the merge commit automatically?`}},"git-undo-07@v1":{title:`Undoing the month-end commit with plain reset`,prompt:`To undo the March closing commit, you ran git reset with no option such as --soft or --hard. Choose the output of the last command when the commands below run in order. HEAD~1 is the commit right before the current one.`,hints:[`Write down, in turn, what remains in each of the three places after the commit is undone: working folder, stage and history.`,`Work out how far among those three places reset without options goes back, and whether Git knew march.txt before that commit.`],explanation:`git reset HEAD~1 without options (--mixed) moves the branch back one commit and also clears the stage to match that commit. The working folder is unchanged, so the edit to summary.txt is left in its pre-add state ( M), and march.txt, first recorded in that commit, drops off the stage too and becomes untracked again (??). Leaving the edits on the stage is what --soft does, and wiping the edits so that nothing is printed is what --hard does. The files were not deleted, so you can add them again and commit.`,code:`# ~/ledger/  ← current directory
# └── summary.txt
# summary.txt contents:
#   Feb total: 400
# Current directory is a git repository.
# Committed above files as "Close February"
echo "Mar total: 520" >> summary.txt
echo "Mar: 12 transactions" > march.txt
git add .
git commit -m "Close March"
git reset HEAD~1
git status --short`,choices:[`A  march.txt
M  summary.txt`,` M summary.txt
?? march.txt`,`(no output)`,` M summary.txt`],answer:` M summary.txt
?? march.txt`,choice_feedback:{"A  march.txt\nM  summary.txt":`Did you think reset without options, like --soft, leaves the committed edits on the stage?`,"(출력 없음)":`Did you think reset without options, like --hard, also wipes the edits in the working folder?`," M summary.txt":`Did you think undoing a commit also deletes the new file first recorded in that commit?`}},"git-undo-08@v1":{title:`Unstaging only the added config file`,prompt:`After editing report.txt and config.txt, you ran git add . to put both on the stage. You want only report.txt in this commit, with config.txt taken off the stage only and its edit kept in the working folder. Select all commands that do this when placed in the blank.`,hints:[`First sort out how config.txt's contents sit on the stage and in the working folder right after git add .`,`Separate whether each command changes the stage or the working folder, and whether it targets one file or the whole folder.`],explanation:`Option 1, git restore --staged config.txt, takes config.txt off the stage only, and option 3, git reset config.txt, is the older way of doing the same thing, so the status becomes " M config.txt" and "M  report.txt". restore without --staged, as in option 2, restores the working folder from the stage, but right after add the two are the same, so nothing changes and config.txt stays staged. Option 4 takes the whole . (current folder) off the stage, so report.txt drops out too, and option 5, --hard, wipes the edits to both files.`,code:`# ~/ledger/  ← current directory
# ├── config.txt
# └── report.txt
# Current directory is a git repository.
# Committed above files as "Start quarter"
echo "Q4 sales" >> report.txt
echo "currency: KRW" >> config.txt
git add .
____
git status --short`,option_explanations:[`It takes config.txt off the stage only and keeps its edit in the working folder, leaving only report.txt staged.`,`Without --staged it restores the working folder from the stage; right after add nothing changes and config.txt stays staged.`,`reset with just a file name is the older way of only unstaging that file, so config.txt's edit stays in the working folder.`,`. is the whole current folder, so report.txt is taken off the stage too and nothing is staged.`,`--hard also overwrites the working folder with the last commit, wiping both edits, so the status shows nothing.`]},"git-undo-09@v1":{title:`Restoring only the committed unit price`,prompt:`In the commit "Update quote", you changed the unit price by mistake. You wanted to leave that commit and the delivery term in terms.txt alone and restore only price.txt to its contents in the previous commit. The last line shows the unit price, the status and the commit messages in turn, but the unit price was still 1500. Choose the line that must be fixed.`,hints:[`Write down what price.txt holds in the last commit, on the stage and in the working folder right after the commit.`,`Check which place the file-restoring command takes its contents from, and whether 1200 is still there.`],explanation:`git restore price.txt without --source restores the working folder from the stage, but since you just committed, the stage also says 1500, so nothing changes. Fixing line 11 to git restore --source=HEAD~1 price.txt brings back only price.txt from the previous commit (unit price: 1200), which then shows as " M price.txt", while terms.txt and the commit history stay as they are. git show HEAD~1:price.txt > price.txt gives the same result. Lines 9 and 10 create the delivery term and the commit that must stay, and line 12 only shows the result.`,code:`# ~/quote/  ← current directory
# ├── price.txt
# └── terms.txt
# price.txt contents:
#   unit price: 1200
# Current directory is a git repository.
# Committed above files as "Quote baseline"
echo "unit price: 1500" > price.txt
echo "delivery: 2 weeks" >> terms.txt
git commit -am "Update quote"
git restore price.txt
cat price.txt; git status --short; git log --format=%s`,choice_feedback:{9:`Did you think putting terms.txt in the same commit makes it impossible to restore price.txt on its own?`,10:`Did you think restore stops working after a commit made with commit -a?`,12:`Did you think cat shows the committed contents rather than the working folder, hiding the restored price?`}},"git-branch-07@v1":{title:`Branching again from the plan branch`,prompt:`Choose the output of the last command when the commands below run in order. This repository's default branch is main.`,hints:[`Check which branch you were on when you created review.`,`Work out whether the history up to the commit review split from carries on into review, and which commit log starts from.`],explanation:`git switch -c review splits off from the last commit of plan, the branch you are on, not from main. So review's history connects main's "Start targets", plan's "Quarter plan" and "Review comment", made on review, and git log shows them starting from the most recent commit. A branch is a line of history, so the commits from before the split carry on into it too.`,code:`# ~/budget/  ← current directory
# └── goals.txt
# goals.txt contents:
#   sales target
# Current directory is a git repository.
# Committed above files as "Start targets"
git switch -c plan
echo "Q1: expand" >> goals.txt
git commit -am "Quarter plan"
git switch -c review
echo "review: on hold" >> goals.txt
git commit -am "Review comment"
git log --format=%s`,choices:[`Review comment
Start targets`,`Review comment`,`Start targets
Quarter plan
Review comment`,`Review comment
Quarter plan
Start targets`],answer:`Review comment
Quarter plan
Start targets`,choice_feedback:{"검토 의견\n목표 시작":`Did you think a new branch always splits off from main?`,"검토 의견":`Did you think a branch's history holds only the commits made on that branch?`,"목표 시작\n분기 계획\n검토 의견":`Did you think git log shows the oldest commit first?`}},"git-branch-08@v1":{title:`Squeezing in an urgent closure notice`,prompt:`While changing the unit price in price.txt on the plan branch (not committed yet), you need to commit a closure notice to main urgently. You want the price change kept only on plan as a "Raise unit price" commit, only a "Closure notice" commit that edits notice.txt added to main, and then to return to plan and carry on. Arrange all five lines below in order. This repository's default branch is main.`,hints:[`First recall where an uncommitted price change goes when you switch branches.`,`For each line, write down the branch at the moment each commit is made and the edits it will include.`],explanation:`Uncommitted edits belong to no branch, so they follow you when you switch. So first commit "Raise unit price" on plan (4), then move to main (1), edit the notice (5), commit "Closure notice" (2) and return to plan (3). Editing the notice on plan first and then moving to main (4,5,1,2,3) gives the same result, because that edit follows you and is committed on main. If you move to main before committing, the price change gets mixed into the "Closure notice" commit and goes into main.`,code:`# ~/store/  ← current directory
# ├── notice.txt
# └── price.txt
# notice.txt contents:
#   notice: none
# price.txt contents:
#   unit price: 1000
# Current directory is a git repository.
# Committed above files as "Open store"
git switch -c plan
echo "unit price: 1200" > price.txt`,choices:[`git switch main`,`git commit -am "Closure notice"`,`git switch plan`,`git commit -am "Raise unit price"`,`echo "notice: closed" > notice.txt`]},"git-branch-09@v1":{title:`Edits that merge without a conflict`,prompt:`While the blank's edit is committed on the revise branch, main edits the Jan line of plan.txt and commits it. Then main merges revise. Select all edits for the blank that merge without a conflict and produce a merge commit. The last command shows the latest commit message on the current branch. This repository's default branch is main.`,hints:[`Write down which line of plan.txt each option changes, and how far it is from the line main changed.`,`Judge whether Git can merge on its own by whether unchanged lines remain between the two branches' edits, or whether it is a different file entirely.`],explanation:`main changed line 1 of plan.txt. Option 1 (adding an Apr line at the end) and option 4 (changing the Mar line) are at a distance, with an unchanged line in between, and option 3 is a different file, so a merge commit, "Merge branch 'revise'", containing both changes is created. Option 2 changes the Feb line, directly next to the Jan line, and option 5 changes the same Jan line, so the merge stops with a conflict and the last commit stays "Adjust Jan". printf 'line1\\nline2\\n' > file rewrites the file, splitting lines at each \\n, and Git treats only the lines that actually changed as changes.`,code:`# ~/budget/  ← current directory
# ├── memo.txt
# └── plan.txt
# plan.txt contents:
#   Jan: 100
#   Feb: 200
#   Mar: 300
# Current directory is a git repository.
# Committed above files as "Budget draft"
git switch -c revise
____
git commit -am "Revision"
git switch main
printf 'Jan: 150\\nFeb: 200\\nMar: 300\\n' > plan.txt
git commit -am "Adjust Jan"
git merge --no-edit revise
git log -1 --format=%s`,choices:[`echo "Apr: 400" >> plan.txt`,`printf 'Jan: 100\\nFeb: 250\\nMar: 300\\n' > plan.txt`,`echo "final" >> memo.txt`,`printf 'Jan: 100\\nFeb: 200\\nMar: 350\\n' > plan.txt`,`printf 'Jan: 120\\nFeb: 200\\nMar: 300\\n' > plan.txt`],option_explanations:[`The Apr line added at the end has an unchanged line between it and main's Jan line, so both merge into Merge branch 'revise'.`,`It changes the Feb line right next to main's Jan line, so the merge stops with a conflict and the latest commit stays Adjust Jan.`,`It edits memo.txt, a different file from main's plan.txt, so Git merges on its own and a merge commit is made.`,`The file is rewritten, but only the changed Mar line counts, and it is away from Jan, so Merge branch 'revise' is made.`,`It changes the same Jan line as main, differently, so the merge stops with a conflict and the latest commit stays Adjust Jan.`]},"git-remote-07@v1":{title:`Status marker before fetching`,prompt:`After a teammate pushed a commit to the server (server.git), you made two commits in your repository. Choose the output of the last command when the commands below run in order. The first line of git status -sb briefly shows the difference between the current branch and origin/main. This repository's default branch is main.`,hints:[`Check when origin/main, which status -sb compares against, was last fetched from the server.`,`Separate whether your commits and the teammate's commit are ahead of the origin/main your repository remembers, or are commits it does not know at all.`],explanation:`git status -sb does not ask the server directly; it compares against the origin/main you last fetched. You have not fetched since push -u, so origin/main does not know about the teammate's commit, and only your two unpushed commits show, as [ahead 2]. The server's new commit appears as behind, like [ahead 2, behind 1], only after git fetch.`,code:`# ~/
# └── ledger/  ← current directory
#     └── rates.txt
# Current directory is a git repository.
# Committed above files as "Rate baseline"
git clone --bare . ~/server.git
git remote add origin ~/server.git
git push -u origin main
# A teammate pushes to the server
git clone ~/server.git ~/team
cd ~/team
echo "card 3%" > fees.txt
git add fees.txt
git commit -m "Fee table"
git push
cd ~/ledger
echo "USD: 1380" >> rates.txt
git commit -am "USD rate"
echo "JPY: 920" >> rates.txt
git commit -am "JPY rate"
git status -sb`,choice_feedback:{"## main...origin/main [ahead 2, behind 1]":`Did you think git status checks the server for new commits every time it runs?`,"## main...origin/main":`Did you think commits you have not pushed yet do not count toward the difference from the server?`,"## main...origin/main [behind 1]":`Did you think status sees the server's new commits right away but does not count your commits until you push?`}},"git-remote-08@v2":{title:`Bringing fetched commits into the working folder`,prompt:`A teammate pushed a shipping table to the server (server.git), and you fetched that commit with git fetch. You have no new commits of your own. Select all commands that, placed in the blank, make the last ls show ship.txt as well. This repository's default branch is main.`,hints:[`Split what fetch changes and does not change across your main, origin/main and the working folder.`,`Work out whether each command merges the fetched history into the current branch, or only checks or fetches.`],explanation:`fetch downloads the server's history and moves only origin/main, leaving the working folder as it is. Option 2, git merge origin/main, brings the fetched origin/main into the current branch, and option 5, git pull, fetches and merges in one step, so both create ship.txt. You have no new commits, so the histories have not diverged and pull does not stop. Option 1 only shows [behind 1], and option 3 just fetches again. In option 4, main is the current branch itself, so it is already up to date, and option 6, push, does not fetch the server's commits. Because your main is behind origin/main, the push is rejected as non-fast-forward and ship.txt is not created either.`,code:`# ~/
# └── shop/  ← current directory
#     └── price.txt
# Current directory is a git repository.
# Committed above files as "Price list"
git clone --bare . ~/server.git
git remote add origin ~/server.git
git push -u origin main
# A teammate pushes to the server
git clone ~/server.git ~/team
cd ~/team
echo "shipping 3000" > ship.txt
git add ship.txt
git commit -m "Shipping table"
git push
cd ~/shop
git fetch
____
ls`,option_explanations:[`It only shows [behind 1], one commit behind the server, without changing files, so ls shows only price.txt.`,`It brings the fetched origin/main into the current branch, so the teammate's ship.txt appears in the working folder.`,`Fetching again still only downloads history and leaves the working folder alone, so ls shows only price.txt.`,`main is the current branch itself, so it only reports being up to date and ls shows only price.txt.`,`It fetches and merges in one step, and with no new commits of yours it does not stop, so ship.txt appears.`,`push does not fetch the server's commits, and main is behind origin/main so it is rejected; only price.txt appears.`]},"git-remote-09@v1":{title:`Log files that are not being ignored`,prompt:`You wanted Git to ignore the whole temp folder and every file whose name ends in .log. But run.log and error.log still appeared in the status on the last line. Choose the line that must be fixed.`,hints:[`Match the file names left in the status against the two rules in .gitignore, character by character.`,`Recall what a rule needs in order to match several files with different names.`],explanation:`Rules in .gitignore are matched against file names as written, so .log matches only a file named exactly ".log". Fix line 10 to echo "*.log" >> .gitignore so that the * (any characters) makes it match every file ending in .log, such as run.log and error.log; then only .gitignore and march.csv remain in the status. temp/ on line 9 matches the whole folder, so temp is already hidden, and rules apply from the moment they are written, even to files created before them, like the one on line 7. mkdir temp is the command that creates the temp folder.`,code:`# ~/report/  ← current directory
# └── summary.txt
# Current directory is a git repository.
# Committed above files as "Report draft"
mkdir temp
echo "interim calc" > temp/calc.txt
echo "run record" > run.log
echo "error record" > error.log
echo "temp/" > .gitignore
echo ".log" >> .gitignore
echo "March figures" > march.csv
git status --short`,choice_feedback:{7:`Did you think .gitignore does not apply to files created before the rule?`,9:`Did you think writing the first rule with > makes the rules added later with >> be ignored?`,11:`Did you think creating a non-ignored new file in the same folder makes the ignored log files show in status too?`}},"git-diff-08@v1":{title:`File list from git diff HEAD`,prompt:`Choose the output of the last command when the commands below run in order. --name-only is an option that shows only the names of changed files.`,hints:[`Write down where intro.txt, table.txt and refs.txt each differ: last commit, stage or working folder.`,`Check what diff with HEAD compares with what, and whether files Git does not track are part of the comparison.`],explanation:`git diff HEAD compares the last commit directly with the working folder, so it shows both the added change (intro.txt) and the change not added (table.txt). refs.txt is a new file that was never added, so Git does not track it and it does not appear in the diff. To see only changes not added, use git diff; to see only the changes going into the next commit, use git diff --staged.`,code:`# ~/report/  ← current directory
# ├── intro.txt
# └── table.txt
# Current directory is a git repository.
# Committed above files as "Report outline"
echo "background" >> intro.txt
git add intro.txt
echo "Q4 figures" >> table.txt
echo "references" > refs.txt
git diff HEAD --name-only`,choice_feedback:{"table.txt":`Did you think git diff HEAD, like git diff, shows only changes that are not added?`,"intro.txt":`Did you think comparing with HEAD shows only the changes going into the next commit?`,"intro.txt\nrefs.txt\ntable.txt":`Did you think newly created files in the working folder also appear in the diff?`}},"git-status-08@v1":{title:`Document rewritten back to its original text`,prompt:`Choose the output of the two commands on the last line, in order. The code runs fresh from the starting state.`,hints:[`Write down separately what text is in the last commit, on the stage and in the working file.`,`Pair up the two states each command compares, then check when the working file was rewritten to its original text.`],explanation:`The working file is back to the original awaiting departure, but loading done is still on the stage. git diff compares the working folder with the stage, so it shows load.txt. In the status, M in the first column means the last commit and the stage differ, and M in the second column means the stage and the working folder differ. > overwrites the file with new text and does not change the fact that the file is already tracked.`,code:`# ~/dockboard/  ← current directory
# └── load.txt
# load.txt contents:
#   awaiting departure
# Current directory is a git repository.
# Committed above files as "Register unloading sheet"
echo "loading done" > load.txt
git add load.txt
echo "awaiting departure" > load.txt
git diff --name-only; git status --short`,choices:[`MM load.txt`,`load.txt
MM load.txt`,`load.txt
M  load.txt`,`(no output)`],answer:`load.txt
MM load.txt`,choice_feedback:{"MM load.txt":`Did you think git diff compares the last commit with the working file instead of the stage?`,"load.txt\nM  load.txt":`Did you think the status's second column compares the last commit with the working file, not the stage?`,"(출력 없음)":`Did you think rewriting the working file with the last commit's text also restores the stage automatically?`}},"git-status-09@v2":{title:`Staging only the changes inside work`,prompt:`You want to leave board.txt edited and stage only route.txt and the new scan.txt inside work. Select all commands for the blank. cd work is a helper command that moves the working location to the work folder. ../board.txt refers to board.txt in the folder one level up.`,hints:[`Distinguish the location where the command runs from the top of the repository.`,`For each option, make a table of how the three files end up on the stage and in the working files.`],explanation:`The current location is work. git add . stages the two changes in that folder, and naming the two files directly does the same. git add -A stages the whole repository, so board.txt goes up too. Taking only ../board.txt off the stage after that keeps the working file's edit and reaches the target state. Naming only route.txt leaves the new scan.txt out. cd moves your location, and ../ points one level above the current folder.`,code:`# ~/yardboard/  ← current directory
# ├── board.txt
# └── work/
#     └── route.txt
# board.txt contents:
#   dispatch pending
# work/route.txt contents:
#   depart west gate
# Current directory is a git repository.
# Committed above files as "Register run sheet"
echo "dispatch confirmed" > board.txt
echo "depart east gate" > work/route.txt
echo "weight checked" > work/scan.txt
cd work
____
git status --short`,option_explanations:[`From work, . means the work folder, so only route.txt and the new scan.txt are staged and board.txt stays edited.`,`-A stages the whole repository whatever the location, so the edit to board.txt one level up goes onto the stage too.`,`Naming route.txt and the new scan.txt directly stages only those two files, and board.txt stays edited.`,`Naming only route.txt leaves the new scan.txt unstaged, so it stays as ?? scan.txt.`,`It stages the whole repository, then unstages only ../board.txt, so its edit stays in the file and only work's two files are staged.`]},"git-commit-08@v3":{title:`Checking the intake sheet commit`,prompt:`The last line shows the committed file contents and then the current status. Choose its output. The code runs fresh from the starting state.`,hints:[`Separate which file is already tracked from when each file is last put on the stage.`,`Check whether the edit made after the manual add is read again by the commit command, and whether new files are included too.`],explanation:`-a stages queue.txt, which is already tracked, again with its contents just before the commit. So not only sorted, added earlier, but also rechecked, appended later with >>, goes into HEAD. local.tmp, never added, is not included and stays ??. git show HEAD:file shows the full contents recorded in the commit, and >> adds a line to the end of a file.`,code:`# ~/dispatchnote/  ← current directory
# └── queue.txt
# queue.txt contents:
#   received
# Current directory is a git repository.
# Committed above files as "Register intake sheet"
echo "sorted" > queue.txt
git add queue.txt
echo "rechecked" >> queue.txt
echo "temp tally" > local.tmp
git commit -am "Record resort"
git show HEAD:queue.txt; git status --short`,choices:[`sorted
rechecked
?? local.tmp`,`sorted
 M queue.txt
?? local.tmp`,`sorted
rechecked`,`received
MM queue.txt
?? local.tmp`],answer:`sorted
rechecked
?? local.tmp`,choice_feedback:{"분류 완료\n M queue.txt\n?? local.tmp":`Did you think that even with -a, only the contents added manually earlier are committed?`,"분류 완료\n재검사 완료":`Did you think -a also commits new files that were never added?`,"접수 완료\nMM queue.txt\n?? local.tmp":`Did you think -a cannot make a commit when the stage and the working file differ?`}},"git-commit-09@v1":{title:`Splitting off a pre-staged permit`,prompt:`permit.txt is already on the stage. You want to commit only the queue.txt edit first, as "Adjust run", and then only permit.txt, as "Register permit". Place each of the four pieces once. Do not delete the contents of either file.`,hints:[`First write down which files must be on the stage just before the first commit.`,`Telling apart a new file that is already staged from one that is not, track the staged list just before each commit.`],explanation:`First take permit.txt off the stage so it stays only in the working folder. Then commit the edit to queue.txt, which is tracked, with -a as Adjust run. Now add permit.txt again and commit it as Register permit, and the two records are separate. -a does not stage new files for the first time, but it is not an option that leaves already-staged new files out of the commit either. Keep the contents and control when they get staged.`,code:`# ~/permitdesk/  ← current directory
# └── queue.txt
# queue.txt contents:
#   vehicle intake
#   weight check
#   route check
#   shift check
#   awaiting exit
# Current directory is a git repository.
# Committed above files as "Run sheet baseline"
echo "exit approved" >> queue.txt
echo "final permit" > permit.txt
git add permit.txt`,choices:[`git commit -m "Register permit"`,`git add permit.txt`,`git restore --staged permit.txt`,`git commit -am "Adjust run"`]},"git-stash-08@v2":{title:`Weigh sheet stashed twice`,prompt:`Choose the file contents and the stash list from the last line, in order. The code runs fresh from the starting state. The stash list shows the most recent entry first. The default branch is main.`,hints:[`Write down separately what is brought out into the working file and which entries stay in the stash list.`,`Track whether apply and drop each change the working file or the stash list, and which entry is the most recent.`],explanation:`After two stashes, the most recent entry is weighing plan. apply brings that edit out into the working folder but keeps it in the stash. Then drop deletes only the weighing plan entry and does not undo the working file that was already brought out. So the file has intake baseline and weight checked, and the remaining packing plan becomes the new stash@{0}. >> is the command that adds a line of text to the end of a file.`,code:`# ~/weighdesk/  ← current directory
# └── ticket.txt
# ticket.txt contents:
#   intake baseline
# Current directory is a git repository.
# Committed above files as "Register weigh sheet"
echo "packing checked" >> ticket.txt
git stash push -m "packing plan"
echo "weight checked" >> ticket.txt
git stash push -m "weighing plan"
git stash apply
git stash drop
cat ticket.txt; git stash list`,choices:[`intake baseline
stash@{0}: On main: packing plan`,`intake baseline
packing checked
stash@{0}: On main: packing plan`,`intake baseline
weight checked`,`intake baseline
weight checked
stash@{0}: On main: packing plan`],answer:`intake baseline
weight checked
stash@{0}: On main: packing plan`,choice_feedback:{"접수 기준\nstash@{0}: On main: 포장안":`Did you think drop also cancels the edit already brought out when it deletes the stash entry?`,"접수 기준\n포장 확인\nstash@{0}: On main: 포장안":`Did you think dropping the most recent entry automatically applies the next entry to the working file?`,"접수 기준\n계량 확인":`Did you think apply, like pop, removes the entry it brings out from the list?`}},"git-stash-09@v1":{title:`Stashing a new document as well`,prompt:`You want to stash both the roster.txt edit and the new draft.txt so that only the original roster.txt is left in the working folder. One stash entry must remain, and applying it later must bring back what was written in both files. Select all commands for the blank.`,hints:[`Follow the case where the new file is not tracked yet and the case where it was already added, separately.`,`Right after each option, check the file list, the existing file's contents and the number of stash entries, and also whether the written text comes back after applying.`],explanation:`stash with -u stashes the edit to the tracked file together with draft.txt, which is not tracked yet. If you add draft.txt first, it becomes tracked and is stashed along with the rest even by a stash without options. Both clear the working folder back to its original state, leave one stash entry, and let you bring the file contents back with apply. A plain stash alone leaves draft.txt behind, and adding pop ends the stash and brings the edits back. add alone does not clear the working folder.`,code:`# ~/shiftarchive/  ← current directory
# └── roster.txt
# roster.txt contents:
#   vehicle check
#   driver check
#   weight check
#   time check
#   document check
# Current directory is a git repository.
# Committed above files as "Shift sheet baseline"
echo "night shift" >> roster.txt
echo "extra approval draft" > draft.txt
____`,option_explanations:[`A stash without options does not take draft.txt, which is not tracked yet, so ?? draft.txt stays in the working folder.`,`-u stashes the roster.txt edit together with untracked draft.txt and clears the folder; apply brings both back.`,`It pops right after stashing, so the entry is deleted and the roster.txt edit and draft.txt are back in the working folder.`,`draft.txt, tracked after add, is stashed by a plain stash too; only the original roster.txt stays, and apply brings both back.`,`add only stages draft.txt without clearing anything, so both files' text stays in the working folder and there is no entry.`]},"git-conflict-09@v1":{title:`Agreeing on two conflicted documents`,prompt:`Two files conflicted. You want route.txt to keep the incoming safety branch's content and gate.txt to hold the new agreement "exit after document check", then finish with an "Agree on operating plan" merge commit. Place each of the four pieces once. The default branch is main.`,hints:[`First distinguish where each file's target content comes from.`,`Write down the two files' contents and stage separately, and check what state both must be in just before the commit.`],explanation:`route.txt picks safety's east gate check with --theirs, and gate.txt uses > to wipe out the markers and both versions and write only the new agreement. The two content choices are on different files, so either can come first. After fixing both, add marks them resolved together, and the merge commit comes last. Moving add earlier either puts content with markers on the stage or leaves out text written later.`,code:`# ~/pairedreview/  ← current directory
# ├── route.txt
# └── gate.txt
# route.txt contents:
#   west gate check
# gate.txt contents:
#   awaiting exit
# Current directory is a git repository.
# Committed above files as "Register inspection sheet"
git switch -c safety
echo "east gate check" > route.txt
echo "exit after inspection" > gate.txt
git commit -am "Register safety plan"
git switch main
echo "north gate check" > route.txt
echo "on-site check" > gate.txt
git commit -am "Register site plan"
git merge safety`,choices:[`git add route.txt gate.txt`,`git commit -m "Agree on operating plan"`,`git checkout --theirs route.txt`,`echo "exit after document check" > gate.txt`]},"git-conflict-10@v2":{title:`Merge state after writing the agreed texts`,prompt:`Before the merge commit, you meant to put both files on the stage as resolved, but UU gate.txt remains in the final status. Choose the line that is wrong as written, so that both files keep their agreed text and are marked resolved. The default branch is main.`,hints:[`Pair each file's contents with its short status.`,`Distinguish removing the markers from a file from putting the resolution into Git, and check both files.`],explanation:`Line 21 adds only route.txt. gate.txt had its markers removed from the file but was never marked resolved, so it stays UU. Adding both files together with git add route.txt gate.txt makes both M in the first column. You can agree by writing new text by hand, and > only changes the contents; it does not stop tracking or change another file's resolution state. The last commit is still Register site plan.`,code:`# ~/pairready/  ← current directory
# ├── route.txt
# └── gate.txt
# route.txt contents:
#   west gate check
# gate.txt contents:
#   awaiting exit
# Current directory is a git repository.
# Committed above files as "Register inspection sheet"
git switch -c safety
echo "east gate check" > route.txt
echo "exit after inspection" > gate.txt
git commit -am "Register safety plan"
git switch main
echo "north gate check" > route.txt
echo "on-site check" > gate.txt
git commit -am "Register site plan"
git merge safety
echo "agreed route" > route.txt
echo "joint document check" > gate.txt
git add route.txt
git status --short; cat route.txt; cat gate.txt; git log -1 --format=%s`,choice_feedback:{19:`Did you think that when two files conflict, writing agreed text into one by hand makes the other impossible to mark resolved later?`,20:`Did you think new text written by hand into a conflicted file cannot be used as the resolution?`}},"git-history-08@v2":{title:`Trip sheet with a seal commit in between`,prompt:`The last line shows trip.txt as stored in two commits, in turn. Choose its output. The code runs fresh from the starting state.`,hints:[`Write down separately the file each commit changed and the whole trip.txt stored at that time.`,`Check what content remains in a commit one step back if that commit did not change the file.`],explanation:`HEAD is Record departure. One step back is Record seal, which changed only seal.txt, and two steps back is Record dispatch. In Record seal too, trip.txt holds the same two lines as at Record dispatch, so both lookups show trip registered and dispatch confirmed. The number after ~ is the distance back in commits, not the number of times the file was edited, and commit:file shows the whole contents, not just the changed lines.`,code:`# ~/triparchive/  ← current directory
# ├── trip.txt
# └── seal.txt
# trip.txt contents:
#   trip registered
# seal.txt contents:
#   seal pending
# Current directory is a git repository.
# Committed above files as "Trip sheet baseline"
echo "dispatch confirmed" >> trip.txt
git commit -am "Record dispatch"
echo "sealed" > seal.txt
git commit -am "Record seal"
echo "departure checked" >> trip.txt
git commit -am "Record departure"
git show HEAD~1:trip.txt; git show HEAD~2:trip.txt`,choices:[`trip registered
dispatch confirmed
departure checked
trip registered
dispatch confirmed`,`trip registered
dispatch confirmed
trip registered`,`trip registered
dispatch confirmed
trip registered
dispatch confirmed`,`dispatch confirmed
dispatch confirmed`],answer:`trip registered
dispatch confirmed
trip registered
dispatch confirmed`,choice_feedback:{"운송 등록\n배차 확정\n출차 확인\n운송 등록\n배차 확정":`Did you think HEAD~1 means the current HEAD's file rather than the one right before?`,"운송 등록\n배차 확정\n운송 등록":`Did you think the number after ~ counts only the commits that changed that file?`,"배차 확정\n배차 확정":`Did you think a commit:file lookup shows only the last added line?`}},"git-history-09@v2":{title:`Trial record and site review`,prompt:`You want to stay on main, look up the trial approved wording, and leave site review in the working file as it is. The last line shows the history lookup, the branch list, the working file and the status in turn. The first lookup currently shows intake on hold; choose the line that must be fixed. Do not change main's history. The default branch is main.`,hints:[`Write down separately which branch the commit you want to read belongs to, and what the current branch and working file are.`,`Check which commit the name in the lookup points to, and whether the actual file changes after the lookup.`],explanation:`Line 12 reads the current main's HEAD and shows intake on hold. Changing it to git show trial:form.txt displays trial approved from the commit trial points to, on screen only. It does not switch branches or overwrite the working file, so main's site review and its edited state stay. The asterisk in git branch marks the current branch, and > is the command that writes new contents to the working file.`,code:`# ~/trialledger/  ← current directory
# └── form.txt
# form.txt contents:
#   intake on hold
# Current directory is a git repository.
# Committed above files as "Document baseline"
git switch -c trial
echo "trial approved" > form.txt
git commit -am "Confirm trial"
git switch main
echo "site review" > form.txt
git show HEAD:form.txt; git branch; cat form.txt; git status --short`,choice_feedback:{10:`Did you think switching to main deletes the commits stacked on trial?`,9:`Did you think -am does not commit edits to files that are already tracked?`}},"git-diff-09@v1":{title:`Lines shrunk versus lines changed`,prompt:`After applying the change file, choose the summary the last command shows. The code runs fresh from the starting state.`,hints:[`In the change file, separate context lines from the lines actually inserted or removed.`,`Calculate the difference in file length and the numbers of insertions and deletions separately.`],explanation:`Three existing middle lines are removed and one line, state=ready, is inserted. The file gets two lines shorter, but stat counts the 3 deleted lines and the 1 inserted line separately rather than the net decrease, so the amount of change is 4. The two context lines before and after do not change and are not counted. update.diff itself was not edited, so it does not appear in the summary.`,code:`# ~/dispatchstat/  ← current directory
# ├── ledger.txt
# └── update.diff
# ledger.txt contents:
#   site=north
#   hold=1
#   pack=2
#   ship=3
#   close=yes
# update.diff contents:
#   --- a/ledger.txt
#   +++ b/ledger.txt
#   @@ -1,5 +1,3 @@
#    site=north
#   -hold=1
#   -pack=2
#   -ship=3
#   +state=ready
#    close=yes
# Current directory is a git repository.
# Committed above files as "Dispatch baseline"
git apply update.diff
git diff --stat`,choice_feedback:{" ledger.txt | 2 --\n 1 file changed, 2 deletions(-)":`Did you think the summary counts only the net decrease in file length, with insertions and deletions cancelling out?`," ledger.txt | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)":`Did you think replacing several consecutive lines with one counts the deletions as a single block?`," ledger.txt | 8 +++-----\n 1 file changed, 3 insertions(+), 5 deletions(-)":`Did you think the context lines before and after in the change file also count as deletions and insertions?`}},"git-diff-10@v2":{title:`Two change files for a release brief`,prompt:`You want to apply both the inspection status change and the quantity change to brief.txt and commit the file with both changes as "Confirm release". Place each of the four pieces once. Leave the two change files as they are.`,hints:[`Write down the before content each change file requires and the after content it produces.`,`Settle the dependency between the file changes first, then check which moment's contents the stage holds.`],explanation:`quantity.diff looks for the context status=checked, so inspect.diff must create that state first. Only adding after both changes puts the final quantity on the stage, and committing after that records the whole target file. Putting add in between makes the working file's quantity and the committed quantity differ.`,code:`# ~/patchhandoff/  ← current directory
# ├── brief.txt
# ├── inspect.diff
# └── quantity.diff
# brief.txt contents:
#   job=pick
#   status=queued
#   qty=5
#   dock=east
#   note=ok
# inspect.diff contents:
#   --- a/brief.txt
#   +++ b/brief.txt
#   @@ -1,5 +1,5 @@
#    job=pick
#   -status=queued
#   +status=checked
#    qty=5
#    dock=east
#    note=ok
# quantity.diff contents:
#   --- a/brief.txt
#   +++ b/brief.txt
#   @@ -1,5 +1,5 @@
#    job=pick
#    status=checked
#   -qty=5
#   +qty=7
#    dock=east
#    note=ok
# Current directory is a git repository.
# Committed above files as "Release baseline"`,choices:[`git commit -m "Confirm release"`,`git apply inspect.diff`,`git add brief.txt`,`git apply quantity.diff`]},"git-status-10@v1":{title:`Recreated after a staged deletion`,prompt:`You put the deletion of load.txt on the stage and then wrote new contents under the same name. Select all commands that, without making a deletion commit, put the recreated contents on the stage as a modification (M  load.txt). Each option runs independently from the same starting state.`,hints:[`Write down separately the deletion left on the stage and the file that reappeared in the working folder.`,`Check whether each command reads the current working file into the stage or only restores the stage.`],explanation:`git rm deletes the file and puts the deletion on the stage, but it does not stage the contents rewritten under the same name. add with the file name, add . for the current location and add -A for the whole repository all stage the new contents, making it a modification M compared with the existing commit. restore --staged puts the original committed file back on the stage, leaving only the working file modified. commit alone records the deletion and leaves the rewritten file untracked.`,code:`# ~/recreatedload/  ← current directory
# └── load.txt
# load.txt contents:
#   truck=A
#   load=2
#   gate=east
#   shift=day
#   seal=ok
# Current directory is a git repository.
# Committed above files as "Loading baseline"
git rm load.txt
echo "truck=B" > load.txt
____
git status --short`,choices:[`git add load.txt`,`git restore --staged load.txt`,`git add .`,`git commit -m "Record deletion"`,`git add -A`],option_explanations:[`It stages the rewritten load.txt's new contents, so the staged deletion becomes a modification M against the existing commit.`,`It puts the original committed file back on the stage, undoing the staged deletion and leaving only the working file modified.`,`add . at the current location also stages the recreated load.txt's new contents, giving a modification M.`,`It commits only the staged deletion, so the rewritten load.txt is left untracked as ?? load.txt.`,`It stages the whole repository as it is now, so the new contents go in instead of the deletion, giving a modification M.`]},"git-remote-10@v2":{title:`Ignore rule passed on to a clone`,prompt:`You want the clone to ignore *.tmp too and show only the ordinary document note.txt as a new file. Select all command groups for the blank. clone copies this repository into a neighboring folder without a network, and cd moves into that copy. The last status output must be ?? note.txt.`,hints:[`Distinguish which of the source's working files, stage and history the clone takes with it.`,`Check whether the rule file is in the last commit at the moment each group finishes.`],explanation:`A clone takes the committed history, not uncommitted files in the working folder. Only the two groups that commit .gitignore, by adding it directly or through add ., pass the rule on. Even add . does not stage build.tmp, which is already ignored. -a alone cannot include .gitignore, which has not been added yet, and staging the unchanged manifest.txt or only adding .gitignore without committing leaves no new rule commit. In a clone without the rule, both cache.tmp and note.txt show.`,code:`# ~/ignorehandoff/  ← current directory
# └── manifest.txt
# manifest.txt contents:
#   site=south
#   team=pack
#   shift=night
#   mode=normal
#   owner=ops
# Current directory is a git repository.
# Committed above files as "Packing baseline"
echo "*.tmp" > .gitignore
echo "local build" > build.tmp
____
git clone . ../replica
cd ../replica
echo "cache" > cache.tmp
echo "memo" > note.txt
git status --short`,choices:[`git commit -am "Ignore rule"`,`git add .gitignore && git commit -m "Ignore rule"`,`git add manifest.txt && git commit -m "Ignore rule"`,`git add . && git commit -m "Ignore rule"`,`git add .gitignore`],option_explanations:[`-a cannot include .gitignore, which is not added yet, so no commit is made and the clone shows both cache.tmp and note.txt.`,`It stages and commits .gitignore, so clone takes the rule along; cache.tmp is ignored and only ?? note.txt appears.`,`It stages only the unchanged manifest.txt, so there is no new rule commit and the clone shows cache.tmp and note.txt.`,`add . skips the already ignored build.tmp and commits .gitignore, so the rule works in the clone and only ?? note.txt appears.`,`It only adds without committing, so the history clone takes has no rule and both cache.tmp and note.txt show.`]},"git-undo-10@v1":{title:`Keeping every edit when undoing a commit`,prompt:`You want to undo only the "Add unloading" commit, keep the latest working text as it is (including inspection and seal), and leave all remaining edits in their pre-add state. Select all commands for the blank. The last line checks the latest commit message, the status and the working file in turn. HEAD~1 is the commit right before.`,hints:[`Split the text added after the latest commit into what is on the stage and what is in the working folder, too.`,`Compare the scope each option changes, among branch, stage and working folder, with the goal.`],explanation:`--mixed and reset without options move the branch to the previous commit and reset the stage to that commit, but keep the working files. So unloading, which was in the commit, inspection, added afterwards, and seal, not added yet, all remain in the working folder, giving a single M in the second column. --soft keeps the existing stage, which already holds inspection, so it stays MM, and --hard wipes the working text too. restore --staged alone does not undo the latest commit.`,code:`# ~/resetinspection/  ← current directory
# └── task.txt
# task.txt contents:
#   truck=C
#   load=4
#   gate=west
#   shift=day
#   seal=wait
# Current directory is a git repository.
# Committed above files as "Unloading baseline"
echo "unload=done" >> task.txt
git commit -am "Add unloading"
echo "inspection=ok" >> task.txt
git add task.txt
echo "seal=closed" >> task.txt
____
git log -1 --format=%s; git status --short; cat task.txt`,option_explanations:[`It moves the branch to Unloading baseline and resets only the stage, so the unloading, inspection and seal lines stay unadded.`,`The commit is undone, but the stage holding unloading and inspection is kept, so the status stays MM task.txt.`,`It also overwrites the working folder with Unloading baseline, wiping the unloading, inspection and seal lines; no status shows.`,`reset without options equals --mixed: it keeps the working file and resets only the stage, giving one M in the second column.`,`It only resets the stage to the last commit without moving the branch, so the latest commit stays Add unloading.`]},"git-stash-10@v2":{title:`Route draft stashed on trial`,prompt:`Choose the output of the last command. The default branch is main, and the code runs fresh from the starting state.`,hints:[`Track separately where the stash entry is and what the current branch points to.`,`Check whether the file being restored changed on the current branch, and where the restored text ends up.`],explanation:`The stash survives branch switches, and pop brings the edit out into the current branch's working folder. On main, only a different file, notice.txt, was committed, so there is no conflict with the plan.txt edit. pop does not move to trial or commit or add the edit, so it shows as a working edit on main, with M in the second column. Desk notice is already committed, so it does not appear in the status.`,code:`# ~/crossstash/  ← current directory
# ├── plan.txt
# └── notice.txt
# plan.txt contents:
#   truck=D
#   load=3
#   gate=north
#   shift=day
#   seal=ok
# notice.txt contents:
#   desk=open
# Current directory is a git repository.
# Committed above files as "Site baseline"
git switch -c trial
echo "route=coast" >> plan.txt
git stash push -m "route draft"
git switch main
echo "desk=ready" > notice.txt
git commit -am "Desk notice"
git stash pop
git status -sb`,choice_feedback:{"## trial\n M plan.txt":`Did you think pop automatically moves to the branch where the stash was made?`,"## main":`Did you think a stash entry made on another branch cannot be brought out on the current branch?`,"## main\nM  plan.txt":`Did you think pop puts the restored edit on the stage automatically?`}},"git-history-10@v1":{title:`Old contents of a deleted document`,prompt:`After committing the deletion of a document, you look up the commit right before the deletion. Choose the result of the last command. The code runs fresh from the starting state.`,hints:[`Draw the file list of the deletion commit and of the commit just before it, separately.`,`Distinguish whether the lookup target is the current working file or a file stored in a specific commit.`],explanation:`The deletion commit removed the file from the current history, but it does not erase the file from earlier commits. HEAD~1 is Register seal, just before the deletion, and it holds all five lines of archive.txt. A commit:file lookup reads the specified record even when the path does not exist in the current working folder, and it does not undo the deletion or restore the file.`,code:`# ~/deletedarchive/  ← current directory
# └── archive.txt
# archive.txt contents:
#   order=packed
#   truck=E
#   gate=south
#   shift=night
# Current directory is a git repository.
# Committed above files as "Archive baseline"
echo "seal=closed" >> archive.txt
git commit -am "Register seal"
git rm archive.txt
git commit -m "Delete archive document"
git show HEAD~1:archive.txt`,choices:[`(error: the file no longer exists, so its past contents cannot be read)`,`order=packed
truck=E
gate=south
shift=night
seal=closed`,`(no output)`,`seal=closed`],answer:`order=packed
truck=E
gate=south
shift=night
seal=closed`,choice_feedback:{"(오류: 현재 파일이 없어 과거 내용도 읽을 수 없음)":`Did you think looking up a past file requires a file with the same name in the current working folder?`,"(출력 없음)":`Did you think committing a file deletion also empties that file's contents in earlier commits?`,"seal=closed":`Did you think commit:file shows only the lines added in that commit rather than the whole file?`}},"git-commit-10@v2":{title:`Retitling the release commit`,prompt:`You want to change only the last commit's message to "Approve release". The number of commits and that commit's file contents must stay the same, and audit=waiting at the end of the working file must be left uncommitted. Select all commands that meet the goal. The last line shows the history, the committed file and the current status in turn.`,hints:[`Write down separately what you want to change and what to keep among the message, the committed file and the working file.`,`Split up the history each command changes and the range of files it stages, and match them against the goal.`],explanation:`There are no new changes on the stage, but --amend -m can still change the last commit's message. The added line in ticket.txt was not added, so it does not go into the new commit's contents and stays as M in the second column. A plain commit -m has nothing staged, so it cannot change the message. Giving -a along with --amend also stages working edits to tracked files. The >> after echo adds a line to the end of an existing file.`,code:`# ~/receiptcaption/  ← current directory
# └── ticket.txt
# ticket.txt contents:
#   job=sort
#   site=harbor
#   crew=day
#   boxes=6
#   state=ready
# Current directory is a git repository.
# Committed above files as "Release draft"
echo "audit=waiting" >> ticket.txt
____
git log --format=%s; git show HEAD:ticket.txt; git status --short`,choices:[`git commit -m "Approve release"`,`git commit --amend -am "Approve release"`,`git commit --amend -m "Approve release"`],option_explanations:[`A plain commit -m has nothing staged, so no commit is made and the message stays Release draft.`,`-a also stages working edits to tracked files, so audit=waiting goes into the commit and the status line disappears.`,`--amend -m changes only the last message to Approve release, and the unadded audit=waiting stays as M in the second column.`]},"git-commit-11@v2":{title:`A branch and a file both named route`,prompt:`You want to see, newest first, the messages of every commit that changed the route file. There is also a branch named route. Select all commands that, placed in the blank, print only "route check" and then "intake base". Files and history stay unchanged.`,code:`# ~/routeindex/  ← current directory
# ├── route
# └── desk.txt
# route contents:
#   task=receive
#   zone=west
#   shift=day
#   limit=6
#   state=open
# desk.txt contents:
#   counter=open
# Current directory is a git repository.
# Committed above files as "intake base"
git switch -c route
git switch main
echo "audit=done" >> route
git commit -am "route check"
echo "counter=closed" > desk.txt
git commit -am "desk closed"
____`,hints:[`Mark whether the word route sits where a file path goes or where a reference to history goes.`,`Check each command's history range, path separator and count limit separately.`],explanation:`The branch route points to the first commit, intake base, while the file of the same name holds the route check change. A route after -- is a file path, so only route check and intake base, the commits that changed that file, appear. Naming HEAD first still reads the same file history from the current commit. A route before -- becomes a branch range, so only the first commit is read, and route with no separator is ambiguous between branch and path, so git reports an error. -1 keeps only the most recent commit of the file history.`,option_explanations:[`A route placed before -- is read as a branch, so only intake base, the first commit that branch points to, appears.`,`A route after -- is a file path, so route check and intake base, the commits that changed that file, appear newest first.`,`-1 keeps only the latest commit that changed the route file, so only route check appears.`,`Even with HEAD named first, the history of the route file after -- is read from the current commit: route check and intake base.`,`Without a separator, route is both a branch and a file name, so git stops with an ambiguity fatal error.`]},"git-branch-11@v2":{title:`Handing over two inspection commits`,prompt:`The default branch is main. Running the commands below in order, choose the output of the last command.`,code:`# ~/equalchanges/  ← current directory
# └── board.txt
# board.txt contents:
#   job=weigh
#   site=depot
#   check=pending
#   shift=night
#   seal=ok
# Current directory is a git repository.
# Committed above files as "checklist base"
git switch -c trial
printf 'job=weigh\\nsite=depot\\ncheck=done\\nshift=night\\nseal=ok\\n' > board.txt
git commit -am "trial check"
git switch main
printf 'job=weigh\\nsite=depot\\ncheck=done\\nshift=night\\nseal=ok\\n' > board.txt
git commit -am "site check"
git merge --no-edit trial
git log --format=%s | grep -c "^"`,hints:[`Check separately whether the file contents match and whether the commit histories match.`,`Sketch what kind of merge record is needed when both sides have their own new commit.`],explanation:`On top of the first base commit, trial check on trial and site check on main are different commits. The changed file contents are identical, but each branch has its own new commit, so one more merge commit is created. The full history has four commits: base, trial, site and merge. Both sides changed the same line to the same result, so there is no content conflict. The pipe | passes the previous output along, grep -c counts matching lines and ^ matches every line start, so it counts the four message lines.`,choice_feedback:{2:`Did you think two edits with identical file contents merge into one commit and leave no merge record?`,3:`Did you think a merge always just links the two histories without a merge commit, even when both sides have new commits?`,5:`Did you think one merge adds a merge commit to each branch, creating two?`}},"git-conflict-11@v2":{title:`Abandoning a review merge, keeping a desk memo`,prompt:`After the two documents conflicted, you took the proposal side for policy.txt only and added it. Now you want to cancel the merge so both documents return to the ops review contents, while keeping audit=waiting, written later in the desk memo, as an uncommitted change. Select all command sets that leave no new commit and no merge in progress.`,code:`# ~/partialmerge/  ← current directory
# ├── policy.txt
# ├── route.txt
# └── memo.txt
# policy.txt contents:
#   type=delivery
#   area=west
#   limit=5
#   shift=night
#   seal=ready
# route.txt contents:
#   path=harbor
#   team=blue
#   truck=6
#   day=mon
#   state=open
# memo.txt contents:
#   desk=ready
#   clerk=day
# Current directory is a git repository.
# Committed above files as "site sheet base"
git switch -c proposal
echo "proposal policy" > policy.txt
echo "proposal route" > route.txt
git commit -am "proposal review"
git switch main
echo "current policy" > policy.txt
echo "current route" > route.txt
git commit -am "ops review"
git merge proposal
git checkout --theirs policy.txt
git add policy.txt
echo "audit=waiting" >> memo.txt
____`,hints:[`Separate the two documents involved in the merge from the unrelated memo, and write down the state each one should end in.`,`Check the state of a merge still in progress after part of the resolution is staged, and how far each command overwrites working files.`],explanation:`The merge is still in progress, so --abort can cancel it even after one document was chosen and added. policy.txt and route.txt return to the ops review contents, and the working-folder change to memo.txt, which has nothing to do with the merge, stays. --hard overwrites memo.txt with the last commit as well. Choosing files with --ours and adding them moves the resolution forward; it does not cancel the merge itself. Also notice that the already-added policy.txt holds the proposal side.`,option_explanations:[`The merge state goes away, but the whole working folder is overwritten with the last commit, so audit=waiting in memo.txt is lost too.`,`Before the commit, the merge can be cancelled even with a file added: both documents return to ops review and memo.txt keeps audit=waiting.`,`Even with --ours, the already-added policy.txt keeps the proposal side; this only advances the resolution, so the merge stays in progress.`]},"git-status-11@v1":{title:`Starting to track a docket and a seal file`,prompt:`The two files in the comments are everything, and this is not yet a Git repository. Running the commands below one line at a time, choose the output of the last command.`,code:`# ~/firstregistration/  ← current directory
# ├── docket.txt
# └── seal.txt
# docket.txt contents:
#   job=check
#   site=yard
#   truck=4
#   shift=day
#   seal=ready
# seal.txt contents:
#   serial=6
#   state=open
git init
git add -A
echo "gate=ready" >> docket.txt
git status --short`,hints:[`Mark how the two files staged before the first commit are classified, and separately mark the file that changed after that.`,`Check whether each status column refers to the staged content or the working content, and on which side the extra line in docket.txt is.`],explanation:`init creates the repository, and add -A stages both files as they are at that moment for the first commit. There is no commit yet, so the first column of both files is A, newly added. After that only docket.txt changed further in the working folder, so its second column also gets M: AM. seal.txt is unchanged since it was staged, so the column after A is blank. add stages the content at the moment it runs; it is not a link that keeps following the file.`,choice_feedback:{"MM docket.txt\nA  seal.txt":`Did you think the first column of a newly staged file turns into M once you edit its working copy?`,"A  docket.txt\nA  seal.txt":`Did you think later working-copy edits to an added file are staged automatically?`,"?? docket.txt\n?? seal.txt":`Did you think files cannot be staged with add before the first commit?`}},"git-diff-11@v2":{title:`Reapplying a quantity patch`,prompt:`Run the commands one line at a time in sequence. Choose the output of the last command.`,code:`# ~/repeatpatch/  ← current directory
# ├── board.txt
# └── revise.diff
# board.txt contents:
#   job=count
#   zone=river
#   qty=4
#   shift=night
#   state=open
# revise.diff contents:
#   --- a/board.txt
#   +++ b/board.txt
#   @@ -1,5 +1,5 @@
#    job=count
#    zone=river
#   -qty=4
#   +qty=6
#    shift=night
#    state=open
# Current directory is a git repository.
# Committed above files as "weigh sheet base"
git apply revise.diff
git apply revise.diff
cat board.txt`,hints:[`Check whether the file after the first command still contains the patch's context and the line it removes.`,`Write down in order how each command's success or rejection leaves the file at that point.`],explanation:`The first apply finds qty=4 and changes it to qty=6. On the second run, the line to remove, qty=4, is already gone, so the apply is rejected. That failure does not undo the apply that already finished, so the final cat shows the five lines with qty=6. The patch is not an operation that adds 2 to the quantity, and it does not keep appending its added line next to a line that already changed. cat shows the current file contents.`,choice_feedback:{"job=count\nzone=river\nqty=4\nshift=night\nstate=open":`Did you think rejecting the second apply automatically cancels the first apply that already finished?`,"job=count\nzone=river\nqty=8\nshift=night\nstate=open":`Did you think the same patch adds the same increase to the current quantity again?`,"job=count\nzone=river\nqty=6\nqty=6\nshift=night\nstate=open":`Did you think the patch's added line is attached again next to the existing line even when the line to remove is missing?`}},"git-history-11@v2":{title:`History after reverting a quantity change`,prompt:`In the final lookup you want to see only two messages, from the top: Revert "qty adjust" and qty adjust. Select all commands for the blank. Files and history stay unchanged.`,code:`# ~/revertedrecords/  ← current directory
# └── sheet.txt
# sheet.txt contents:
#   task=weigh
#   site=canal
#   qty=3
#   shift=day
#   seal=open
# Current directory is a git repository.
# Committed above files as "weigh base"
git switch -c audit
echo "qty=6" >> sheet.txt
git commit -am "qty adjust"
git revert --no-edit HEAD
____`,hints:[`Draw the current file contents and the commits left in history separately.`,`For each range, mark which side is included and which is excluded, then check whether the reverted change is still reachable in history.`],explanation:`revert does not erase the qty adjust commit; it adds a new commit that applies the opposite change. The file is back to the base contents, but audit has two commits, qty adjust and the Revert, that main does not have. main..HEAD, HEAD --not main and ^main HEAD all take the current history minus the commits shared with main and show the same two messages. Reversing the direction asks for new commits only on main, and there are none, so nothing prints. The latest commit on main itself is weigh base; main does not follow audit automatically.`,option_explanations:[`main..HEAD lists commits in HEAD but not in main, so qty adjust, which revert did not erase, appears together with the Revert commit.`,`The reversed direction asks for commits only on main, and there are no such new commits, so nothing prints.`,`--not main removes weigh base, the commit shared with main, leaving only Revert "qty adjust" and qty adjust.`,`main does not follow audit and stays at weigh base, so asking for the last two shows only weigh base.`,`^main means exclude the commits in main, so Revert "qty adjust" and qty adjust, which exist only on audit, appear.`]},"git-commit-12@v1":{title:`Adding mocha to the cafe menu`,prompt:`You added a mocha line to menu.txt and want to record this change as a new commit "add mocha". Select all commands that, placed in the blank, make the last command print two lines: add mocha and menu board. --format=%s shows only the message of each commit on one line.`,code:`# ~/cafe/  ← current directory
# └── menu.txt
# menu.txt contents:
#   Americano
# Current directory is a git repository.
# Committed above files as "menu board"
echo "Mocha" >> menu.txt
____
git log --format=%s`,choices:[`git commit -m "add mocha"`,`git commit -am "add mocha"`,`git add menu.txt && git commit -m "add mocha"`,`git add menu.txt && git commit --amend -m "add mocha"`,`git commit -m "add mocha"; git add menu.txt`],hints:[`After running each option, follow how far the Mocha line has gone: the working folder, the staging area or a commit.`,`What goes into a commit comes from the staging area. Check what -a and --amend in each option change: the staging area or the commit history.`],explanation:`A commit records only what is in the staging area (the content you chose with git add for the next commit). The Mocha line added with echo is still only in the working folder, so it must be staged before it can go into a new commit. In git commit -am "add mocha", -a automatically adds the change to the tracked menu.txt and then commits, and git add menu.txt && git commit -m "add mocha" commits once add succeeds, so with either command the history becomes add mocha, menu board. git commit -m alone, without add, finds an empty staging area and makes no commit, and adding after the commit does not help because the commit has already failed, so the history stays at menu board alone. --amend does not stack a new commit; it rewrites the last commit, menu board, into a commit that includes the Mocha line, so only add mocha remains in the history. echo "text" >> file appends a line to the end of the file; A && B runs B only if A succeeded, and A; B runs B after A finishes. If an AI tells you to commit and git log shows no new message, first check whether add was skipped.`,option_explanations:[`The Mocha line was never added, so the staging area is empty, no commit is made and only menu board remains in the history.`,`-a automatically stages the change to the tracked menu.txt and commits it, so the history becomes add mocha, menu board.`,`add stages the Mocha line and the commit follows, so the history becomes add mocha, menu board.`,`--amend rewrites the menu board commit instead of stacking a new one, so only add mocha remains in the history.`,`The commit runs first with an empty staging area and fails; the later add only stages, so the history is just menu board.`]},"git-stash-11@v1":{title:`Minutes paused mid-meeting`,prompt:`While writing a decision line in the minutes, something urgent came up. You want to set this change aside without committing so you can bring it back later, and return the working folder to the last commit. Select all commands that, placed in the blank, make the last command print only one line: minutes draft.`,code:`# ~/minutes/  ← current directory
# └── minutes.txt
# minutes.txt contents:
#   minutes draft
# Current directory is a git repository.
# Committed above files as "start minutes"
echo "Decision: budget on hold" >> minutes.txt
____
cat minutes.txt; git status --short`,choices:[`git stash -u`,`git stash list`,`git stash push -m "decision memo" && git stash pop`,`git stash`,`git stash push -m "decision memo"`],hints:[`After each option, separate whether the decision line stays in the working folder or moves into the stash.`,`Recall whether push, -u, list and pop after stash each put changes away, show the list or take changes back out.`],explanation:`git stash puts uncommitted changes in a stash inside Git and returns the working folder to the last commit. Plain git stash, git stash push -m "decision memo" with a note, and git stash -u, which also stashes new files, all stash the change to the tracked minutes.txt, so cat shows only minutes draft and git status --short prints nothing. stash push sounds like git push, but it has nothing to do with a server; it puts changes in the stash. git stash list only shows the stash list, so the decision line stays, and running git stash pop right after stashing brings the change back to the working folder, so both of those show M minutes.txt in the status. echo "text" >> file appends a line to the file and cat file shows its contents; A; B runs B after A, and A && B runs B only if A succeeded. After the urgent work is done, get the stashed change back with git stash pop.`,option_explanations:[`-u also stashes new files, and the change to the tracked minutes.txt is stashed too, leaving only minutes draft.`,`list only shows the stash list, so the decision line stays and the status shows M minutes.txt.`,`The change is stashed with a note, then pop takes it straight back out, so the decision line returns and the status shows M minutes.txt.`,`The change to the tracked minutes.txt goes into the stash and the working folder returns to the last commit, leaving only minutes draft.`,`The change is stashed with a note, so the working folder returns to the last commit and only minutes draft remains.`]},"git-remote-11@v1":{title:`An order sheet and a scratch memo`,prompt:`In the bakery repository you created an order sheet, order.txt, and a scratch memo, draft.tmp. You want only the ignore-rule file (.gitignore) and order.txt in a new commit "add order", while Git neither manages draft.tmp nor shows it in the status. Use all three lines below and put them in order.`,code:`# ~/bakery/  ← current directory
# └── recipe.txt
# Current directory is a git repository.
# Committed above files as "start recipes"
echo "dough notes" > draft.tmp
echo "2 loaves of bread" > order.txt`,choices:[`git add .`,`git commit -m "add order"`,`echo "*.tmp" > .gitignore`],hints:[`At the moment each line runs, write down whether draft.tmp is a new file Git does not know yet or a file already staged.`,`Recall which files an ignore rule affects and what git add . stages from the current folder.`],explanation:`Git pretends not to see new files whose names match a name or pattern in .gitignore. * means any characters, so *.tmp matches draft.tmp, whose name ends in .tmp. If the rule is written first, git add . (stage all changed and new files in the current folder at once) skips draft.tmp and stages only .gitignore and order.txt, and the following commit records those two as "add order". So the tracked list (git ls-files) is .gitignore, order.txt, recipe.txt and the status prints nothing. If add runs first, draft.tmp is staged and tracking begins, so writing the rule afterwards does not keep draft.tmp out of the commit, because rules only affect new files that are not tracked yet. Committing before add finds an empty staging area and makes no commit. echo "text" > file writes the file anew with that text. If an AI creates a temporary file and then suggests git add ., first check whether .gitignore has a rule for it.`},"git-conflict-12@v1":{title:`Weekday and weekend opening hours`,prompt:`Run the commands below in order and choose the output of the last command. The default branch of this repository is main.`,code:`# ~/cafe/  ← current directory
# └── hours.txt
# hours.txt contents:
#   open: 9am
# Current directory is a git repository.
# Committed above files as "opening hours"
git switch -c weekend
echo "open: 10am" > hours.txt
git commit -am "weekend hours"
git switch main
echo "open: 8am" > hours.txt
git commit -am "weekday hours"
git merge weekend
git commit -m "combine hours"
git log -1 --format=%s`,choices:[`combine hours`,`Merge branch 'weekend'`,`weekday hours`,`weekend hours`],answer:`weekday hours`,hints:[`Right after git merge weekend, first work out whether the merge finished and what state hours.txt was left in.`,`When a conflict occurs, the merge stays paused, and the conflicted file shows as UU in git status --short.`],explanation:`The two branches changed the same line of hours.txt differently, so git merge weekend reports a conflict and pauses the merge. hours.txt then shows as UU (not merged yet) in git status --short, and git commit is refused while UU remains. So git commit -m "combine hours" makes no commit, and the last command, git log -1 --format=%s (the message of the most recent commit), shows weekday hours, made on main before the merge. On a conflict Git stops before making the merge commit, so Merge branch 'weekend' does not exist either, and the merge ran on main, so weekend hours from weekend does not end up on top. To finish the merge, remove the conflict markers from the file, keep only the content you want, mark it resolved with git add hours.txt and commit. echo "text" > file writes the file anew with that text.`,choice_feedback:{"시간 합치기":`Did you think running git commit after a conflict still creates the merge commit?`,"Merge branch 'weekend'":`Did you think merge creates a merge commit with the default message first, even when there is a conflict?`,"주말 시간":`Did you think merge moves the current branch to weekend's last commit?`}},"git-history-12@v1":{title:`Work log of a radio script`,prompt:`Run the commands below in order and choose the output of the last command. --format=%s shows only the message of each commit on one line. The default branch of this repository is main.`,code:`# ~/radio/  ← current directory
# ├── intro.txt
# └── script.txt
# Current directory is a git repository.
# Committed above files as "prepare show"
git switch -c guest
echo "Guest: Hajun" >> script.txt
git commit -am "book guest"
git switch main
echo "opening music" >> intro.txt
git commit -am "edit opening"
git log --format=%s guest`,choices:[`book guest`,`edit opening
prepare show`,`edit opening
book guest
prepare show`,`book guest
prepare show`],answer:`book guest
prepare show`,hints:[`Write down which branch was current when each commit was made, and mark the commit where guest branched off.`,`log follows the chain from the starting commit back to each previous commit and shows it newest first. Draw which commit each commit was stacked on.`],explanation:`When you put a branch name after git log, it shows that branch's whole history from the most recent commit, no matter which branch you are on. guest branched off at prepare show and stacked book guest, so the history of guest is book guest and, below it, prepare show from before the split. edit opening was stacked only on main after switching back, so it is not in the history of guest. The range main..guest would show only book guest, which main lacks, and git log with no name would show edit opening and prepare show from the current branch main. echo "text" >> file appends a line to the end of the file. To see what was stacked on a work branch an AI created, you can check with git log branch-name without switching branches.`,choice_feedback:{"손님 섭외":`Did you think giving a branch name shows only the commits newly made on that branch?`,"오프닝 수정\n방송 준비":`Did you think git log shows the current branch's history no matter what name follows it?`,"오프닝 수정\n손님 섭외\n방송 준비":`Did you think git log gathers the commits of all branches in the order they were made?`}},"git-undo-11@v1":{title:`Fixing a snack stall price list`,prompt:`Run the commands below in order and choose the output of the last command.`,code:`# ~/stall/  ← current directory
# └── price.txt
# price.txt contents:
#   tteokbokki: 4000
# Current directory is a git repository.
# Committed above files as "price list"
echo "tteokbokki: 5000" > price.txt
git commit -am "raise price"
git revert --no-edit HEAD
git status --short; cat price.txt`,choices:[`tteokbokki: 5000`,`tteokbokki: 4000`,` M price.txt
tteokbokki: 4000`,`M  price.txt
tteokbokki: 4000`],answer:`tteokbokki: 4000`,hints:[`After the revert, separate the contents of price.txt from where that change sits: a commit, the staging area or the working folder.`,`Each undo command changes a different place (commit history, staging area, working folder). Recall what revert leaves behind instead of erasing history.`],explanation:`git revert HEAD makes one more commit, Revert "raise price", that applies the last commit (raise price) in reverse (--no-edit skips the message editor and uses the default message). Because it applies the change in reverse, price.txt returns to tteokbokki: 4000, and that change is committed right away, so nothing is left modified in the working folder or the staging area. So git status --short prints nothing and cat shows tteokbokki: 4000. revert does not erase history; it records that the change was undone, so git log keeps Revert "raise price", raise price and price list. If only the file had changed without a commit, an M mark would remain, but revert goes all the way to a commit. echo "text" > file writes the file anew with that text, cat file shows its contents, and A; B runs B after A. This is why an AI suggests revert to undo a commit already shared with others.`,choice_feedback:{"떡볶이: 5000":`Did you think revert only records that a change was undone and leaves the file contents as they are?`," M price.txt\n떡볶이: 4000":`Did you think revert only changes the file back and the commit must be made separately?`,"M  price.txt\n떡볶이: 4000":`Did you think revert only stages the undone content and does not commit it?`}},"git-branch-12@v1":{title:`Lunch and dinner menu branches`,prompt:`You want to commit the lunch menu item kimbap only on the lunch branch. Select all command sets that, placed in the blank, stack the "lunch menu" commit on lunch so the last command prints two lines: stew and kimbap. The default branch of this repository is main.`,code:`# ~/menu/  ← current directory
# └── list.txt
# list.txt contents:
#   stew
# Current directory is a git repository.
# Committed above files as "menu draft"
____
echo "kimbap" >> list.txt
git commit -am "lunch menu"
git switch lunch
cat list.txt`,hints:[`Next to each set, write down which branch is current when it finishes.`,`git switch -c name creates a new branch, and git switch name moves to an existing branch. The branch a commit lands on is whichever branch is current at the moment of the commit.`],explanation:`git switch -c name creates a new branch at the current commit and moves to it, and git switch name moves to an existing branch. A commit lands only on the branch that is current at that moment, so the set must end on lunch for lunch menu to land on lunch. The set that creates lunch, goes to main and returns with git switch lunch, and the set that creates dinner and then creates lunch, both end on lunch, so the final cat shows stew and kimbap. If dinner is created after lunch, or the set ends by moving to dinner, the commit lands on dinner, and if it just returns to main, the commit lands on main, so list.txt after switching to lunch holds only stew. echo "text" >> file appends a line to the end of the file, A && B runs B only if A succeeded, and cat file shows its contents. When an AI switches branches several times and then asks you to commit, first check the current branch with the * mark in git branch.`,option_explanations:[`It creates lunch, goes to main and returns with git switch lunch, so the commit lands on lunch and stew and kimbap appear.`,`It moves to dinner, created after lunch, so the commit lands on dinner and list.txt on lunch holds only stew.`,`The commit happens after returning to main and lands on main, so list.txt on lunch holds only stew.`,`It ends by moving to dinner, so the commit lands on dinner and list.txt on lunch holds only stew.`,`It creates dinner, then creates lunch and moves to it, so the commit lands on lunch and stew and kimbap appear.`]},"git-stash-12@v1":{title:`Pausing a survey summary twice`,prompt:`Run the commands below in order and choose the output of the last command. The default branch of this repository is main.`,code:`# ~/survey/  ← current directory
# └── summary.txt
# summary.txt contents:
#   survey summary
# Current directory is a git repository.
# Committed above files as "start survey"
echo "add response table" >> summary.txt
git stash push -m "table work"
echo "conclusion paragraph" >> summary.txt
git stash push -m "conclusion work"
git stash list`,choices:[`stash@{0}: On main: conclusion work
stash@{1}: On main: table work`,`stash@{0}: On main: table work
stash@{1}: On main: conclusion work`,`stash@{0}: On main: conclusion work`,`stash@{1}: On main: conclusion work
stash@{0}: On main: table work`],answer:`stash@{0}: On main: conclusion work
stash@{1}: On main: table work`,hints:[`Write down what was in the working folder at the moment each push ran, and how many entries pile up in the stash.`,`Each line of stash list looks like stash@{number}: On branch: note. Recall how the list and the numbers change each time you stash.`],explanation:`git stash push -m "note" puts uncommitted changes in the stash with a note and returns the working folder to the last commit. So after the first push stashes the response table line, the conclusion paragraph added next is stashed separately by the second push, and two entries pile up in the stash. git stash list shows entries starting with the most recently stashed one, and the top entry, stash@{0}, is always the most recent. So conclusion work appears as stash@{0} and table work, stashed earlier, as stash@{1} (On main is the branch you were on when stashing). Stashing again does not delete the earlier entry; its number just moves down by one. echo "text" >> file appends a line to the end of the file. pop, apply and drop without a number act on the top entry, stash@{0}, so when an AI suggests stash pop, first check with git stash list which entry is on top.`,choice_feedback:{"stash@{0}: On main: 표 작업\nstash@{1}: On main: 결론 작업":`Did you think the stash list numbers entries from stash@{0} starting with the first one stashed?`,"stash@{0}: On main: 결론 작업":`Did you think a new stash replaces the entry stashed before it?`,"stash@{1}: On main: 결론 작업\nstash@{0}: On main: 표 작업":`Did you think numbers are assigned from 0 in stashing order and only the display starts with the latest?`}},"git-status-12@v1":{title:`Cleaning up a salon booking folder`,prompt:`An AI suggested starting the repository over and gave you a command that deletes the whole hidden folder .git (rm -rf .git). Run the commands below in order and choose what the last line shows on screen.`,code:`# ~/salon/  ← current directory
# ├── booking.txt
# └── price.txt
# Current directory is a git repository.
# Committed above files as "bookings"
rm -rf .git
ls; git status --short`,hints:[`Separate what rm -rf .git deletes from what it leaves, then decide whether this folder is still a Git repository afterwards.`,`ls shows names of files that are not hidden, and git commands work only inside a Git repository. Recall where in the folder Git keeps its history.`],explanation:`All of Git's commit history and settings live in the hidden folder .git that git init created. rm -rf .git deletes that folder and everything in it without asking (-r goes into folders, -f does not ask), so the whole commit history is gone and salon becomes an ordinary folder. The working files booking.txt and price.txt are outside .git and stay, so ls shows both files. In a folder that is no longer a repository, git status cannot find .git and reports the fatal: not a git repository error. For the folder to stay a repository with both files shown as ??, you would have to run git init again, and even then the old commits would not come back. Deleting .git does not delete the working files, but it is not harmless either: the whole history is lost. A; B runs B after A. If an AI tells you to delete .git to start the repository over, it means throwing away all history so far, so be sure to check before running it.`,choice_feedback:{"booking.txt  price.txt":`Did you think .git is a disposable settings folder, so Git keeps working afterwards and nothing changes?`,"booking.txt  price.txt\n?? booking.txt\n?? price.txt":`Did you think deleting .git removes only the commit history, leaving a repository where the files are untracked new files?`,"fatal: not a git repository (or any of the parent directories): .git":`Did you think deleting .git also deletes the working files Git was managing?`}},"git-diff-12@v1":{title:`Updating a kimbap shop stock sheet`,prompt:`Run the commands below in order and choose the output of the last command.`,code:`# ~/kimbap/  ← current directory
# └── stock.txt
# stock.txt contents:
#   radish: 4 tubs
#   seaweed: 30 sheets
# Current directory is a git repository.
# Committed above files as "stock sheet"
printf 'radish: 2 tubs\\nseaweed: 30 sheets\\n' > stock.txt
git diff | grep "^-"`,choices:[`--- a/stock.txt
-radish: 4 tubs`,`-radish: 4 tubs`,`diff --git a/stock.txt b/stock.txt
--- a/stock.txt
@@ -1,2 +1,2 @@
-radish: 4 tubs`,`(no output)`],answer:`--- a/stock.txt
-radish: 4 tubs`,hints:[`Recall which lines git diff prints besides the changed lines, and look at what those lines start with.`,`Before the changed lines, git diff prints header lines naming the compared files and a range line, and grep checks each received line against the pattern separately.`],explanation:`git diff shows changes that are not added yet in diff form, so the change printf made to stock.txt appears. The output is, in order: the diff --git line and the index line, the before-file header --- a/stock.txt, the after-file header +++ b/stock.txt, the range line @@ -1,2 +1,2 @@, the removed line -radish: 4 tubs, the added line +radish: 2 tubs, and the context line seaweed: 30 sheets, which starts with a space. In grep "^-", ^ means the start of the line, so only lines whose first character is - remain, and the header --- a/stock.txt stays along with the removed line. To see only removed lines, also drop the header with grep -v "^---". Because of ^, lines with - only in the middle, like the diff --git line or the @@ line, are left out, and changes not yet added do appear in git diff, so the output is not empty. printf '...' > file writes the file anew, splitting lines at each \\n, and | passes the previous command's output to the next command. Remember that headers get mixed in when you pick out only the removed lines from an AI's edit.`,choice_feedback:{"-단무지: 4통":`Did you think the file-name header does not start with -, so grep "^-" leaves only the removed line?`,"diff --git a/stock.txt b/stock.txt\n--- a/stock.txt\n@@ -1,2 +1,2 @@\n-단무지: 4통":`Did you think grep "^-" picks any line that contains a - anywhere?`,"(출력 없음)":`Did you think git diff shows only changes staged with add, so unstaged edits do not appear?`}},"git-diff-13@v1":{title:`A clinic schedule and a saved patch`,prompt:`Looking at the clinic schedule slots.txt, an AI made slot.diff to change Tuesday to all day. Suppose the edit in the blank was made before applying that diff. Select all edits that, placed in the blank, make the last line print a single line: 1. grep -c -x counts the lines exactly equal to the quoted text.`,code:`# ~/clinic/  ← current directory
# ├── slot.diff
# └── slots.txt
# slots.txt contents:
#   Mon: AM
#   Tue: PM
#   Wed: closed
#   Thu: AM
# slot.diff contents:
#   --- a/slots.txt
#   +++ b/slots.txt
#   @@ -1,3 +1,3 @@
#    Mon: AM
#   -Tue: PM
#   +Tue: all day
#    Wed: closed
____
git apply slot.diff; grep -c -x "Tue: all day" slots.txt`,choices:[`printf 'Mon: closed\\nTue: PM\\nWed: closed\\nThu: AM\\n' > slots.txt`,`echo "Fri: PM" >> slots.txt`,`printf 'Mon: AM\\nTue: all day\\nWed: closed\\nThu: AM\\n' > slots.txt`,`printf 'Mon: AM\\nTue: PM\\nWed: AM\\nThu: AM\\n' > slots.txt`,`printf 'Mon: AM\\nTue: PM\\nWed: closed\\nThu: closed\\n' > slots.txt`],hints:[`For each option, check which lines slot.diff must find in the edited slots.txt and whether those lines are still intact.`,`git apply looks for the place where the diff's context lines and - lines appear unchanged in the current file; if it cannot find it, it leaves the file alone and reports an error.`],explanation:`git apply looks for the place where the diff's context lines (starting with a space) and - lines appear unchanged in the current file and applies there; if it cannot find it, it leaves the file as it is and prints two lines, error: patch failed and patch does not apply. The lines slot.diff looks for are the three lines in the @@ -1,3 range: Mon: AM, Tue: PM and Wed: closed. Changing the Thu: line outside the range or appending a Fri: line at the end leaves those three lines intact, so the patch applies, one Tue: all day line appears and the last line prints only 1. Changing a context line such as the Mon: or Wed: line means the place cannot be found, the patch is rejected and 0 follows. Changing the line to Tue: all day in advance removes the - line Tue: PM, so the patch is also rejected; 1 appears after the two error lines because of the pre-written line, so the output is not just 1. grep -c -x "text" file counts lines exactly equal to the text, and printf '...' > file writes the file anew, splitting lines at each \\n. A diff an AI made from an old file breaks when a line edited in the meantime is inside its context, so when an apply is rejected, compare the context lines and - lines first.`,option_explanations:[`The context line Mon: AM is missing from the current file, so a patch does not apply error appears and 0 follows from the unchanged file.`,`The Fri: line is outside the @@ range, so the context and - lines are intact, the patch applies and one Tue: all day line gives just 1.`,`The - line Tue: PM is already gone, so two rejection error lines come first, then 1 follows because of the pre-written Tue: all day.`,`The trailing context line Wed: closed changed, so a patch does not apply error appears and 0 follows from the unchanged file.`,`The changed Thu: line lies outside the range the diff checks, so the patch applies and one Tue: all day line gives just 1.`]},"git-undo-12@v1":{title:`Rolling back a farm harvest log`,prompt:`Run the commands below in order and choose the output of the last line. HEAD~1 is the commit right before the current one.`,code:`# ~/farm/  ← current directory
# └── harvest.txt
# harvest.txt contents:
#   Jan: 120 boxes
# Current directory is a git repository.
# Committed above files as "Jan harvest"
echo "Feb: 135 boxes" >> harvest.txt
git commit -am "Feb harvest"
echo "Mar: 150 boxes" >> harvest.txt
echo "check storage" > memo.txt
git reset --hard HEAD~1
git status --short; cat harvest.txt`,choices:[`?? memo.txt
Jan: 120 boxes`,`Jan: 120 boxes`,`?? memo.txt
Jan: 120 boxes
Feb: 135 boxes`,` M harvest.txt
?? memo.txt
Jan: 120 boxes
Feb: 135 boxes
Mar: 150 boxes`],answer:`?? memo.txt
Jan: 120 boxes`,hints:[`After the reset, separate what happens to the commit history, the tracked harvest.txt and the newly created memo.txt.`,`The three reset options all move the branch; they differ in how far they overwrite the staging area and the working folder.`],explanation:`HEAD~1 is Jan harvest, the commit right before the current commit, Feb harvest. git reset --hard HEAD~1 moves the branch to Jan harvest, cancelling the Feb harvest commit, and also overwrites the tracked files in the staging area and the working folder with that commit's contents. So the committed Feb line and the uncommitted Mar line are both gone, and cat shows only Jan: 120 boxes. memo.txt was never added, so it is a new file Git does not track; reset does not touch it, and it stays as ?? memo.txt in git status --short. With --hard but without HEAD~1, the commit would have stayed and only the Mar line would have been discarded, and a reset with no option would have left harvest.txt, written up to Mar, as M. echo "text" >> file appends a line to the end of the file, and cat file shows its contents. If an AI suggests reset --hard to clean up, uncommitted changes cannot be recovered, so check with git status first.`,choice_feedback:{"1월: 120상자":`Did you think reset --hard also deletes new uncommitted files, making the folder identical to that commit?`,"?? memo.txt\n1월: 120상자\n2월: 135상자":`Did you think reset --hard HEAD~1 discards only uncommitted changes and keeps the last commit?`," M harvest.txt\n?? memo.txt\n1월: 120상자\n2월: 135상자\n3월: 150상자":`Did you think --hard, like a reset with no option, only cancels the commit and keeps the changes in the working folder?`}},"git-undo-13@v1":{title:`Redoing a cart feature commit`,prompt:`When an AI committed the total feature, it also committed the check log check.log. You want to commit again with the same message "total feature", this time with only the change to cart.py, leaving check.log as an untracked file instead of deleting it. Use all three lines below and stack them in the order they should run. HEAD~1 is the commit right before the current one.`,code:`# ~/mall/  ← current directory
# └── cart.py
# cart.py contents:
#   total = 0
# Current directory is a git repository.
# Committed above files as "cart draft"
echo "total += 500" >> cart.py
echo "total check" > check.log
git add .
git commit -m "total feature"`,choices:[`git commit -m "total feature"`,`git restore --staged check.log`,`git reset --soft HEAD~1`],hints:[`Just before each of the three lines runs, write down where check.log is: the last commit, the staging area or the working folder.`,`A reset that cancels a commit leaves the committed changes in different places depending on its option, and a command that unstages affects only changes staged at that moment.`],explanation:`A commit records what is staged at that moment, so you must unstage check.log before committing again. First, git reset --soft HEAD~1 cancels the total feature commit: only the branch goes back to cart draft, and the cart.py change and check.log stay staged (M  cart.py, A  check.log). Next, git restore --staged check.log unstages only check.log; since it was a new file when first added, it becomes untracked again (??) and the file is not deleted. Finally, git commit -m "total feature" makes a new commit with only the cart.py change left in the staging area. Before the commit is cancelled, the staging area matches the last commit, so restore --staged has nothing to unstage, and unstaging after the commit leaves check.log in the commit already made. If the commit comes first, nothing has changed, so no commit is made, and the later reset --soft ends with the total feature commit cancelled. If an AI mixed a log file or a secret file into a commit, you can repack it like this before pushing to a server.`},"git-conflict-13@v1":{title:`Day and night duty roster`,prompt:`Run the commands below in order and choose the output of the last line. The default branch of this repository is main.`,code:`# ~/team/  ← current directory
# └── duty.txt
# duty.txt contents:
#   duty: TBD
# Current directory is a git repository.
# Committed above files as "duty roster"
git switch -c night
echo "duty: Seojun" > duty.txt
git commit -am "night duty"
git switch main
echo "duty: Harin" > duty.txt
git commit -am "day duty"
git merge night
git commit -am "merge duty"
git log -1 --format=%s; cat duty.txt`,choices:[`day duty
<<<<<<< HEAD
duty: Harin
=======
duty: Seojun
>>>>>>> night`,`merge duty
<<<<<<< HEAD
duty: Harin
=======
duty: Seojun
>>>>>>> night`,`merge duty
duty: Harin`,`merge duty
duty: Seojun`],answer:`merge duty
<<<<<<< HEAD
duty: Harin
=======
duty: Seojun
>>>>>>> night`,hints:[`After git merge night stops, check what is written in duty.txt and whether the commit on line 14 is accepted in that state.`,`During a conflict, the file contents and the resolved mark move separately. Recall what must happen first for a merge commit to be accepted.`],explanation:`main and night changed the same line differently, so git merge night stops with a conflict, and duty.txt holds main's duty: Harin (HEAD) on top and night's duty: Seojun below, with markers. In this state, git commit without -a is refused because UU remains, but git commit -am adds all tracked files before committing. That add marks duty.txt as resolved and UU disappears, so the merge commit merge duty is made with the marker-filled contents as they are. So git log -1 --format=%s shows merge duty, and cat shows the five lines with the markers still in. commit -am does not pick either side for you; to keep only one side, choose it with git checkout --ours or --theirs before committing. git log -1 --format=%s shows only the message of the last commit. If an AI suggests git commit -am after a conflict, first check with cat whether <<<<<<< markers remain.`,choice_feedback:{"주간 당번\n<<<<<<< HEAD\n당번: 하린\n=======\n당번: 서준\n>>>>>>> night":`Did you think a commit with -a is also refused while a conflicted file remains?`,"당번 합침\n당번: 하린":`Did you think commit -am finishes the merge by picking the current branch's contents?`,"당번 합침\n당번: 서준":`Did you think commit -am picks the contents of the branch being merged in?`}},"git-branch-13@v1":{title:`Keeping a winter drink on its own branch`,prompt:`You meant to record the winter drink mulled wine only on the winter branch as a "winter menu" commit and then return to main. The last line shows the current branch's menu.txt and then the commit messages of the winter branch, but menu.txt on main also had mulled wine, and the history of winter had no winter menu. Choose the line that is wrong as written. The default branch of this repository is main.`,code:`# ~/bistro/  ← current directory
# └── menu.txt
# menu.txt contents:
#   Americano
# Current directory is a git repository.
# Committed above files as "menu board"
git switch -c winter
echo "mulled wine" >> menu.txt
git commit -m "winter menu"
git switch main
cat menu.txt; git log --format=%s winter`,hints:[`After each line runs, write down in order the current branch, the history of winter and the menu.txt in the working folder.`,`Uncommitted changes belong to no branch and follow you when you switch. Also recall what goes into a commit.`],explanation:`git switch -c winter moves to winter, and echo adds mulled wine to menu.txt, but git commit -m on line 9 runs without add, so the staging area is empty and no commit is made (no changes added to commit). So mulled wine stays in the working folder as an uncommitted change, and since uncommitted changes belong to no branch, it follows git switch main over to main. That is why cat on the last line shows mulled wine and the history of winter has only menu board. If line 9 becomes git commit -am "winter menu", the change to the tracked menu.txt is added and committed on winter, and returning to main turns menu.txt back into main's last commit, Americano. switch -c moves to the branch it creates, so line 7 is right, and switch main does not move commits, so line 10 is right too. git log --format=%s winter shows the commit messages of the winter branch, newest first. If an AI told you to commit on a branch, check that a [winter ...] line appeared in the output right after the commit.`,choice_feedback:{7:`Did you think git switch -c only creates winter and stays on main, so the following commit landed on main?`,10:`Did you think git switch main moves the commit made on winter over to main, leaving nothing on winter?`}},"git-branch-14@v1":{title:`Switching back from a concert encore branch`,prompt:`After committing the encore piece on the encore branch, you do the work in the blank and then try to move to main. Select all options that, placed in the blank, put a * in front of main in the final git branch. The default branch of this repository is main.`,code:`# ~/studio/  ← current directory
# ├── lineup.txt
# └── notes.txt
# lineup.txt contents:
#   Part 1: piano
# notes.txt contents:
#   rehearsal at 6pm
# Current directory is a git repository.
# Committed above files as "concert lineup"
git switch -c encore
echo "Part 2: cello" >> lineup.txt
git add lineup.txt
git commit -m "add encore"
____
git switch main
git branch`,choices:[`echo "costume check" >> notes.txt`,`echo "Part 3: choir" >> lineup.txt`,`echo "2 lights" > light.txt`,`echo "Part 3: choir" >> lineup.txt
git add lineup.txt
git commit -m "add part 3"`,`echo "Part 3: choir" >> lineup.txt
git add lineup.txt`],hints:[`For each option, find the files with uncommitted changes at the moment git switch main runs, and also write down what those files contain on main.`,`Switching branches replaces working files with the last commit of the target branch. If that would lose uncommitted changes, Git refuses to switch and tells you to commit or stash.`],explanation:`When you switch branches, Git replaces the files in the working folder with the last commit of the target branch (main). Uncommitted changes belong to no branch and usually come along, but if the file has different contents on main so the change would be overwritten, git switch is refused and you stay on encore. lineup.txt differs from main because Part 2 was committed on encore, so with Part 3 added you cannot switch, whether or not it was added. notes.txt is the same on both branches, so the costume check change is not overwritten and comes along, and the new file light.txt, which main does not have, also comes along. Once Part 3 is committed too, nothing would be overwritten, so the switch succeeds. So main gets the * in the final git branch in three cases: the notes.txt change, the new file and the Part 3 commit. When refusing, Git suggests committing the change or putting it away with stash. git branch lists branches and puts * in front of the current one. If an AI tells you to switch branches and it is refused, commit that file's change first.`,option_explanations:[`notes.txt is the same on both branches, so the costume check change is not overwritten and comes along to main.`,`lineup.txt differs on main, so switching would overwrite the Part 3 change; Git refuses and you stay on encore.`,`main has no light.txt, so nothing would be overwritten and the new file comes along to main.`,`Part 3 is committed on encore, so nothing would be overwritten; the switch succeeds and lineup.txt shows main's contents.`,`Staged but not committed, the change would be overwritten by main's lineup.txt, so the switch is refused and you stay on encore.`]},"git-remote-12@v1":{title:`A secret file in an exhibit list`,prompt:`To stop Git from managing secret.txt and commit an ignore rule along with it, you ran the commands an AI gave you. Run the commands below in order and choose the output of the last line.`,code:`# ~/gallery/  ← current directory
# ├── secret.txt
# └── works.txt
# Current directory is a git repository.
# Committed above files as "exhibit list"
echo "secret.txt" > .gitignore
git rm secret.txt
git add .gitignore
git commit -m "exclude secret file"
ls; git ls-files`,hints:[`Separate whether git rm secret.txt changes only Git's tracked list or also the folder on your computer.`,`An already tracked file stays tracked even if it is listed in .gitignore, so a separate command is needed to untrack it. ls shows files that are not hidden, and git ls-files shows the files Git manages.`],explanation:`.gitignore only affects new files that are not tracked yet, so to untrack the already committed secret.txt you need git rm. But git rm secret.txt without --cached removes secret.txt from Git's management in the next commit and also deletes the file on your computer. So after the commit, ls shows only works.txt (.gitignore starts with a dot, so it is hidden and ls does not show it), and git ls-files shows .gitignore and works.txt. To keep the file and only stop tracking it, use git rm --cached secret.txt. git rm is not a command that merely marks a file as ignored, nor does it delete only the folder's file while leaving the tracked list as it is. ls shows the file names in the current folder, and git ls-files shows the list of files Git manages. If an AI gives you git rm to remove a secret file from the repository, first check that --cached is included.`,choice_feedback:{"secret.txt  works.txt\n.gitignore\nworks.txt":`Did you think git rm removes the file only from Git's tracked list and keeps the file on your computer?`,"works.txt\n.gitignore\nsecret.txt\nworks.txt":`Did you think git rm deletes only the folder's file and leaves Git's tracked list unchanged even after a commit?`,"secret.txt  works.txt\n.gitignore\nsecret.txt\nworks.txt":`Did you think git rm only marks the file to be ignored from now on and changes neither the file nor the tracked list?`}},"git-remote-13@v1":{title:`Sharing a tulip delivery with a teammate`,prompt:`You wanted to commit the tulip delivery, send it to the server (server.git) and receive it in a teammate's copy, team. The last command shows the commit messages in team, but tulips arrived was missing. Choose the line that is wrong as written. The default branch of this repository is main.`,code:`# ~/
# └── florist/  ← current directory
#     └── flowers.txt
# Current directory is a git repository.
# Committed above files as "flower list"
git clone --bare . ~/server.git
git remote add origin ~/server.git
git push -u origin main
git clone ~/server.git ~/team
echo "20 bunches of tulips" >> flowers.txt
git add flowers.txt
git commit -m "tulips arrived"
git fetch
cd ~/team
git pull
git log --format=%s`,hints:[`Follow line by line how far the tulips arrived commit has gone: florist, server.git or team.`,`Recall whether fetch, pull and push each change the history on the server or in your own repository.`],explanation:`git commit stacks tulips arrived only in the florist repository; to send it to the server (server.git), you need git push. But git fetch on line 13 does the opposite: it downloads new commits from the server and only moves origin/main, so nothing is sent to the server. So git pull in team finds no new commit on the server, and the history in team has only flower list. If line 13 becomes git push, the commit goes up to main on origin, set with -u on line 8, and git pull in team receives it, showing tulips arrived and flower list. -u only sets where to push on the first push and does not push later commits by itself, so line 8 is right, and pull fetches the server's current history, so line 15 is right too. git clone --bare copies only the history, with no working folder, to serve as the server, and cd changes the current location. If an AI tells you to share work with a teammate, check the ahead mark in git status -sb to confirm you pushed after committing.`,choice_feedback:{15:`Did you think git pull only fetches again what was received at the first clone and not commits added to the server later?`,8:`Did you think linking with -u at first should push later commits automatically, and this line failed to link properly?`}},"git-commit-13@v1":{title:`Amending a bakery recipe message`,prompt:`After committing the cake sugar change, you ran a command an AI gave you to add the butter amount to the message of the earlier bread butter commit. Run the commands below in order and choose the output of the last command. --format=%s shows only the message of each commit on one line.`,code:`# ~/bakery/  ← current directory
# ├── bread.txt
# └── cake.txt
# Current directory is a git repository.
# Committed above files as "organize recipes"
echo "butter 20g" >> bread.txt
git commit -am "bread butter"
echo "sugar 30g" >> cake.txt
git commit -am "cake sugar"
git commit --amend -m "bread butter 20g"
git log --format=%s`,choices:[`bread butter 20g
organize recipes`,`bread butter 20g
bread butter
organize recipes`,`cake sugar
bread butter 20g
organize recipes`,`bread butter 20g
cake sugar
bread butter
organize recipes`],answer:`bread butter 20g
bread butter
organize recipes`,hints:[`Write down the order in which the commits were stacked, and work out which of them --amend rewrites.`,`--amend does not stack another commit; it rewrites one existing commit. Recall which commit is its target at the moment the command runs.`],explanation:`The commits were stacked in this order: bread butter on top of organize recipes, then cake sugar on top of it. --amend does not stack another commit; it rewrites the last commit at the moment it runs, using the staging area's contents and the new message. So the commit rewritten is not bread butter but the last commit, cake sugar, and since nothing new was staged, its cake.txt change stays and only the message becomes bread butter 20g. git log --format=%s is newest first, so it shows bread butter 20g, bread butter, organize recipes. --amend does not go looking for an earlier commit that matches the message, does not add to the number of commits, and does not combine it with earlier commits. Now the top commit holds the cake sugar change despite its message. echo "text" >> file appends a line to the end of the file. If an AI suggests --amend to fix the previous commit's message, first check with git log that the commit to fix really is the last one.`,choice_feedback:{"식빵 버터 20g\n레시피 정리":`Did you think --amend combines the earlier commits into one and gives it the new message?`,"케이크 설탕\n식빵 버터 20g\n레시피 정리":`Did you think --amend changes the message of bread butter, the earlier commit you meant to fix?`,"식빵 버터 20g\n케이크 설탕\n식빵 버터\n레시피 정리":`Did you think --amend -m stacks one more commit with the new message?`}},"git-commit-14@v1":{title:`Splitting a vanilla latte launch into commits`,prompt:`After editing the menu and prices together, you meant to put menu.txt in an add menu item commit and price.txt in a separate add price commit. The last line shows the list of commit messages and then the file names in the last commit, but add price was missing from the history and both files were in the last commit. Choose the line that is wrong as written.`,code:`# ~/cafe/  ← current directory
# ├── menu.txt
# └── price.txt
# Current directory is a git repository.
# Committed above files as "start menu"
echo "vanilla latte" >> menu.txt
echo "vanilla latte 4800" >> price.txt
git add menu.txt price.txt
git commit -m "add menu item"
git add price.txt
git commit -m "add price"
git log --format=%s; git show --name-only --format= HEAD`,hints:[`At the moment each commit line runs, write down which files are in the staging area.`,`commit turns everything in the staging area at that moment into one commit.`],explanation:`Line 8 staged menu.txt and price.txt together. commit turns everything staged at that moment into one commit, so both files go into the add menu item commit on line 9. Then add on line 10 has no change to stage, and commit on line 11 has nothing to record, so no commit is made and add price is missing from the history. If line 8 becomes git add menu.txt, add menu item holds only menu.txt and add price holds only price.txt, staged on line 10, so the last line shows add price, add menu item, start menu and price.txt. add on line 10 is a correct command as written, and even with -a on line 11, price.txt is already committed, so there is no change to record. git show --name-only --format= HEAD shows only the names of the files in the last commit. When an AI tells you to commit each file separately, alternate add and commit one file at a time.`,choice_feedback:{10:`Did you think add on line 10 cannot stage the previously committed price.txt again, so the add price commit was not made?`,11:`Did you think the add price commit was not made because the commit on line 11 lacks -a?`}},"git-commit-15@v1":{title:`Checking the latest library commit message`,prompt:`After a commit, an AI told you to check that it went in by looking at only the one-line message of the last commit. Select all commands that, placed in the blank, print only one line on screen: recommended book.`,code:`# ~/library/  ← current directory
# ├── books.txt
# └── hours.txt
# Current directory is a git repository.
# Committed above files as "loan list"
echo "Sat until 6pm" >> hours.txt
git commit -am "opening hours"
echo "The Little Prince" >> books.txt
git commit -am "recommended book"
____`,hints:[`For each option, separately work out how many commits it shows and in what form it shows one commit.`,`log options split into those that set how many commits to show and those that set how one commit is shown. Given a path, it chooses among the commits that changed that file.`],explanation:`git log shows commits starting with the most recent, and -1 keeps only the top one. --format=%s shows only the message of each commit, so git log -1 --format=%s shows the single line recommended book. git log -1 --format=%s -- books.txt, given a path, picks the latest of the commits that changed books.txt, and the last commit, recommended book, changed books.txt, so the same single line appears. --format=%s without -1 shows recommended book, opening hours and loan list. -1 without --format=%s shows the commit number (hash), author, date and indented message over several lines, and --oneline shows the message after a short hash. Hashes differ from computer to computer. echo "text" >> file appends a line to the end of the file, and git commit -am commits the changes to tracked files. When an AI asks you to check the commit you just made, look at the message first with git log -1 --format=%s.`,option_explanations:[`--format=%s shows only messages but sets no count, so recommended book, opening hours and loan list all appear.`,`-1 picks only the most recent commit and --format=%s shows only its message, so the single line recommended book appears.`,`No message format is set, so the commit number (hash), author, date and indented message appear over several lines.`,`--oneline shows a short hash together with the message, so a 7-character number precedes recommended book.`,`It picks the latest commit that changed books.txt, which is the last commit, so the single line recommended book appears.`]},"git-history-13@v1":{title:`A zine story branch merging in cover work`,prompt:`Run the commands below in order and choose the output of the last command. --graph draws the relationships between commits with symbols on the left. The default branch of this repository is main.`,code:`# ~/zine/  ← current directory
# ├── cover.txt
# └── story.txt
# Current directory is a git repository.
# Committed above files as "start zine"
git switch -c story
echo "episode 2" >> story.txt
git commit -am "episode 2 draft"
git switch main
echo "spring issue" >> cover.txt
git commit -am "spring cover"
echo "summer issue" >> cover.txt
git commit -am "summer preview"
git switch story
git merge --no-edit main
git log --graph --format=%s`,choices:[`* Merge branch 'main' into story
* episode 2 draft
* start zine`,`*   Merge branch 'main' into story
|\\
| * episode 2 draft
* | summer preview
* | spring cover
|/
* start zine`,`*   Merge branch 'main' into story
|\\
| * summer preview
| * spring cover
* | episode 2 draft
|/
* start zine`,`*   Merge branch 'main' into story
|\\
| * spring cover
| * summer preview
* | episode 2 draft
|/
* start zine`],answer:`*   Merge branch 'main' into story
|\\
| * summer preview
| * spring cover
* | episode 2 draft
|/
* start zine`,hints:[`Make a table of which branch is current when merge runs and on which branch each commit was made.`,`Within each branch strand, newer commits appear above their parents; which side each strand sits on under a merge commit depends on where merge was run.`],explanation:`story branched off at start zine and stacked episode 2 draft, and main then stacked spring cover and summer preview in turn. Both sides have new commits, so git merge --no-edit main, run on story, makes the merge commit Merge branch 'main' into story that joins the two lines. Within each strand, a child commit sits above its parent (while two parallel strands are not ordered strictly by creation time). From start zine at the bottom, it splits into two strands at |/; the left strand shows episode 2 draft from story, the current branch where merge ran, and the right strand shows spring cover from main, which was merged in, with summer preview above it, before both meet in the merge commit at the top through |\\. The left strand is not always main, merged-in commits do stay in the graph, and within one strand the later commit is on top. The vertical order between two parallel strands can differ from the order of creation, so episode 2 draft, made first of all, is drawn below the commits on the right. If an AI tells you to get the latest changes on a work branch with git merge main, check afterwards with git log --graph that the two lines met in a merge commit.`,choice_feedback:{"* Merge branch 'main' into story\n* 2화 원고\n* 잡지 시작":`Did you think commits from the merged-in branch are not drawn in the graph?`,"*   Merge branch 'main' into story\n|\\\n| * 2화 원고\n* | 여름호 예고\n* | 봄호 표지\n|/\n* 잡지 시작":`Did you think the left strand of --graph always shows main's commits?`,"*   Merge branch 'main' into story\n|\\\n| * 봄호 표지\n| * 여름호 예고\n* | 2화 원고\n|/\n* 잡지 시작":`Did you think the earlier commit is drawn on top within one strand?`}},"git-history-14@v1":{title:`Looking up an earlier cafe price list`,prompt:`An AI told you to check the price list from before the price rise with git show HEAD~1:price.txt. Select all options where, if the work in the blank was done first, the last command prints latte 4000. Each option runs separately from the same starting state. The default branch of this repository is main.`,code:`# ~/cafe/  ← current directory
# ├── notice.txt
# └── price.txt
# price.txt contents:
#   latte 4000
# Current directory is a git repository.
# Committed above files as "price list"
echo "latte 4500" > price.txt
git commit -am "raise price"
____
git show HEAD~1:price.txt`,choices:[`git switch -c side`,`echo "closed: Mon" >> notice.txt
git commit -am "notice"`,`git switch -c side
echo "closed: Mon" >> notice.txt
git commit -am "notice"`,`git switch -c side
echo "closed: Mon" >> notice.txt
git commit -am "notice"
git switch main`,`echo "latte 5000" > price.txt`],hints:[`For each option, write down the current branch when it finishes, and that branch's last commit and the one right before it.`,`HEAD is the most recent commit of the current branch, and HEAD~1 is one commit back from there.`],explanation:`Once raise price is committed, main's HEAD is raise price and HEAD~1 is price list, which stores latte 4000. HEAD is the most recent commit of the current branch, so the commit it points to changes only when a commit is stacked on the current branch or you switch to another branch. git switch -c side makes no commit; it only moves to a branch that splits off at the same commit, so HEAD~1 is still price list. In the set that commits the notice on side and returns to main, the notice commit exists only on side, so main's HEAD~1 is price list. Editing price.txt in the working folder does not change what is stored in commits. On the other hand, if a notice commit is stacked on the current branch, HEAD~1 is one commit back, raise price, even though that commit changed only notice.txt, so latte 4500 appears; staying on side after committing the notice also makes raise price the HEAD~1 of the current branch, side. echo "text" >> file appends a line to the end of the file, and > writes the file anew with that text. If an AI tries to show earlier contents with HEAD~1, first check with git log --format=%s -2 that no more commits were made in the meantime and that you did not switch branches.`,option_explanations:[`It only creates and moves to a new branch, so HEAD is still raise price and HEAD~1, price list, shows latte 4000.`,`One more notice commit is stacked on the current branch, so HEAD~1 becomes raise price and latte 4500 appears.`,`The notice commit is stacked on the current branch side, so HEAD~1 becomes raise price and latte 4500 appears.`,`The notice commit is only on side and you return to main, where HEAD is raise price, so HEAD~1, price list, shows latte 4000.`,`Uncommitted edits do not change what commits hold, so HEAD~1, price list, shows latte 4000.`]},"git-stash-13@v1":{title:`Stashing novel chapters one and two`,prompt:`You stashed a scene you were writing in chapter 1 and started chapter 2 in a new file, then tried to stash chapter 2 for a moment and take it back out. Run the commands below in order and choose the output of the last line. The default branch of this repository is main.`,code:`# ~/novel/  ← current directory
# └── ch1.txt
# ch1.txt contents:
#   chapter 1 draft
# Current directory is a git repository.
# Committed above files as "start novel"
echo "cafe scene detail" >> ch1.txt
git stash push -m "scene on hold"
echo "chapter 2 first line" > ch2.txt
git stash push -m "start chapter 2"
git stash pop
cat ch1.txt; ls; git stash list`,choices:[`chapter 1 draft
cafe scene detail
ch1.txt  ch2.txt`,`chapter 1 draft
ch1.txt  ch2.txt
stash@{0}: On main: scene on hold`,`chapter 1 draft
cafe scene detail
ch1.txt  ch2.txt
stash@{0}: On main: scene on hold`,`chapter 1 draft
cafe scene detail
ch1.txt`],answer:`chapter 1 draft
cafe scene detail
ch1.txt  ch2.txt`,hints:[`Write down which files had changed at the moment the second stash push ran, and how many entries the stash has then.`,`stash push -m stashes the same scope as plain stash. Also recall which entry pop takes out when no number is given.`],explanation:`The first git stash push stashes cafe scene detail, added to ch1.txt, with the note scene on hold and returns ch1.txt to the single line chapter 1 draft. ch2.txt, created next, is a new file that was never added, so the second stash push reports that there are no changes to stash (No local changes to save), makes no entry and leaves ch2.txt as it is. So the stash holds only scene on hold, and git stash pop without a number takes out that top entry, restores cafe scene detail to ch1.txt and removes it from the list. The last line shows the two lines of ch1.txt and the two file names, and git stash list is empty, so nothing appears. If you assume chapter 2 was stashed, you pick the result where the chapter 1 scene stays in the stash; if you assume pop keeps the entry, you pick the result with one more list line. stash does not delete a new file it could not stash either; to stash new files too, use git stash -u. echo "text" >> file appends a line to the end of the file, > writes the file anew with that text, and ls shows the file names in the folder. If an AI suggests stash pop, first check with git stash list that the top entry is the work you want back.`,choice_feedback:{"1장 초안\nch1.txt  ch2.txt\nstash@{0}: On main: 장면 보류":`Did you think stash push stashes a new file even when it is the only change, and pop takes it out?`,"1장 초안\n카페 장면 묘사\nch1.txt  ch2.txt\nstash@{0}: On main: 장면 보류":`Did you think pop keeps the entry it took out in the stash list?`,"1장 초안\n카페 장면 묘사\nch1.txt":`Did you think stash clears new files it could not stash out of the working folder?`}},"git-stash-14@v1":{title:`A typo in a quarterly report title`,prompt:`You want to keep the conclusion you were writing in report.txt uncommitted and first record only the title typo fix as a "fix title" commit. The commit uses git commit -am, as an AI told you. In the end, the fix title commit must hold only title.txt, and the conclusion must stay uncommitted in report.txt. Use each of the four lines once and put them in order.`,code:`# ~/quarter/  ← current directory
# ├── report.txt
# └── title.txt
# report.txt contents:
#   Q1 results
# title.txt contents:
#   Quarterly Reprot
# Current directory is a git repository.
# Committed above files as "report draft"
echo "writing conclusion" >> report.txt`,choices:[`echo "Quarterly Report" > title.txt`,`git stash`,`git stash pop`,`git commit -am "fix title"`],hints:[`After each line runs, write down where the changes to report.txt and title.txt are: the working folder or the stash.`,`commit -am records all changes to tracked files.`],explanation:`commit -am automatically includes every change to files already tracked, so if report.txt still has the conclusion, it goes into the fix title commit too. So first git stash puts the conclusion in the stash and returns report.txt to the last commit, then you fix the title and commit only title.txt with git commit -am "fix title". Finally, git stash pop takes the conclusion back out, and it returns to report.txt as an uncommitted change. Fixing the title before stashing stashes the title fix as well, leaving nothing to commit, and popping before the commit puts the conclusion back where -a picks it up. echo "text" > file writes the file anew with that text, and >> appends a line to the end of the file. When an AI tells you to commit with git commit -am and you have changes that should not be committed yet, stash them first.`},"git-stash-15@v1":{title:`What a plain stash takes from a sales folder`,prompt:`After doing the work in the blank, you ran git stash. Select all options where the last line shows only one line: sales.txt. Each option runs separately from the same starting state.`,code:`# ~/sales/  ← current directory
# └── sales.txt
# sales.txt contents:
#   Q1 sales
# Current directory is a git repository.
# Committed above files as "start sales sheet"
____
git stash
git status --short; ls`,choices:[`echo "Q2 sales" >> sales.txt`,`echo "table by store" > stores.txt`,`echo "Q2 sales" >> sales.txt
git add sales.txt
echo "Q3 outlook" >> sales.txt`,`echo "table by store" > stores.txt
git add stores.txt
echo "total" >> stores.txt`,`echo "Q2 sales" >> sales.txt
echo "table by store" > stores.txt
git add sales.txt`],hints:[`For each option, write down what each file is just before git stash: a staged change, an unstaged change or a new file never added.`,`Plain stash takes changes to files Git tracks, including staged ones. Recall what happens to a file that was never added.`],explanation:`Plain git stash takes changes to files Git already tracks, both staged ones and further edits made after staging, puts them all in the stash and returns the working folder to the last commit. So editing only sales.txt, editing sales.txt again after adding it, and adding the new stores.txt and then appending a total line are all stashed: the status is empty and only sales.txt remains in the folder. A new file that was added becomes tracked, so later edits are stashed along with it and it is cleared from the folder too. On the other hand, stores.txt, never added, stays and shows as ?? stores.txt, and adding a different file does not get it stashed along. When there is only a new file, stash reports there are no changes to stash (No local changes to save). To stash new files too, use git stash -u. echo "text" >> file appends a line to the end of the file, and ls shows the file names in the folder. If an AI suggested stash and ?? is still in the status, that file was not stashed.`,option_explanations:[`stash takes the change to the tracked sales.txt, so the status is empty and only sales.txt remains in the folder.`,`With only a new file there is nothing to stash; stores.txt stays, so ?? stores.txt and both file names appear.`,`Both the staged Q2 sales and the later Q3 outlook are stashed, so the status is empty and only sales.txt remains.`,`The added new file stores.txt is stashed with its later total line and cleared from the folder, so only sales.txt remains.`,`The sales.txt change is stashed, but the unadded stores.txt stays, so ?? stores.txt and both file names appear.`]},"git-conflict-14@v1":{title:`Fish bun stand prices merged with -X theirs`,prompt:`Run the commands below in order and choose the output of the last line. The default branch of this repository is main.`,code:`# ~/stand/  ← current directory
# └── price.txt
# price.txt contents:
#   fish bun: 1000
# Current directory is a git repository.
# Committed above files as "base price"
git switch -c winter
echo "fish bun: 1500" > price.txt
git commit -am "winter price"
git switch main
echo "fish bun: 800" > price.txt
git commit -am "discount price"
git merge -X theirs --no-edit winter
git status --short; cat price.txt`,choices:[`M  price.txt
fish bun: 1500`,`fish bun: 800`,`UU price.txt
<<<<<<< HEAD
fish bun: 800
=======
fish bun: 1500
>>>>>>> winter`,`fish bun: 1500`],answer:`fish bun: 1500`,hints:[`When merging two conflicting branches with -X theirs, work out separately whether the merge stops or goes all the way, and which side's value remains.`,`-X theirs is an option used at the moment of merging, and theirs in it means the same side as --theirs used when resolving conflicts.`],explanation:`main and winter changed the same line of price.txt differently, so a plain merge would stop with a conflict. A merge with -X theirs picks the content of the branch being merged in (theirs), winter, for the conflicting lines in advance, so it does not stop and goes on to make the merge commit. So git status --short shows no remaining changes and cat shows only winter's value. theirs is the side being merged in, not main, the current branch where merge ran; no conflict markers or UU appear, and nothing is left to add and commit. However, -X theirs only picks one of the two sides, so it cannot produce a new value found on neither branch. echo "text" > file writes the file anew with that text, and A; B runs B after A. If an AI suggests -X theirs to avoid a conflict, it means the current branch's edit to the same line disappears, so decide first which side to keep.`,choice_feedback:{"M  price.txt\n붕어빵: 1500":`Did you think -X theirs only picks one side's content and you must make the merge commit yourself?`,"붕어빵: 800":`Did you think theirs in -X theirs refers to main, the current branch where merge ran?`,"UU price.txt\n<<<<<<< HEAD\n붕어빵: 800\n=======\n붕어빵: 1500\n>>>>>>> winter":`Did you think a merge that changed the same line still stops with conflict markers even with -X theirs?`}},"git-undo-14@v1":{title:`Reverting a bookstore closure notice`,prompt:`You committed a newly created closure notice and then meant to undo it while keeping a record, leaving the not-yet-committed comic price line as it was in the working folder. The last line shows the list of commit messages, the contents of price.txt and the files in the folder, in that order, but even the comic 8000 line was gone. Choose the line that is wrong as written.`,code:`# ~/bookstore/  ← current directory
# └── price.txt
# price.txt contents:
#   novel 12000
# Current directory is a git repository.
# Committed above files as "price list"
echo "comic 8000" >> price.txt
echo "closed: Tuesday" > notice.txt
git add notice.txt
git commit -am "closure notice"
git revert --no-edit HEAD
git log --format=%s; cat price.txt; ls`,hints:[`Follow which files' changes went into the closure notice commit and which of them revert applies in reverse.`,`revert applies the entire change of the commit it undoes in reverse. Also recall what the option on the commit command includes.`],explanation:`comic 8000 on line 7 is a change not meant to be committed yet, and lines 8 and 9 create the new file notice.txt and stage it. But git commit -am on line 10, because of -a, automatically includes the change to the already tracked price.txt as well, so the closure notice commit holds both the notice and the comic price line. git revert on line 11 makes a Revert "closure notice" commit that applies that commit's entire change in reverse, so not only does notice.txt disappear, comic 8000 in price.txt is removed too. If line 10 becomes git commit -m "closure notice", the commit holds only the added notice.txt, revert undoes only the notice, and comic 8000 stays as an uncommitted change. Line 9 stages only notice.txt, the file it names, and revert does not touch uncommitted changes unrelated to the commit it undoes, so line 11 is also right as written. If an AI tells you to add a new file and then commit everything at once with git commit -am, first check with git status --short that no change that should stay out would be included.`,choice_feedback:{9:`Did you think the add on line 9 staged the price.txt change along with notice.txt?`,11:`Did you think the revert on line 11 also erases uncommitted changes unrelated to the commit it undoes?`}},"git-diff-14@v1":{title:`Reading the hunk range of a gym class list`,prompt:`You edit the gym class list class.txt as in the blank and then check the diff. git diff > now.diff writes the diff that would appear on screen into the file now.diff instead. Select all edits that, placed in the blank, make the last command show the single line @@ -1,3 +1,3 @@.`,code:`# ~/gym/  ← current directory
# └── class.txt
# class.txt contents:
#   yoga
#   pilates
#   swimming
# Current directory is a git repository.
# Committed above files as "class list"
____
git diff > now.diff
grep "^@@" now.diff`,choices:[`printf 'pilates\\nyoga\\nswimming\\n' > class.txt`,`echo "boxing" >> class.txt`,`printf 'yoga\\npilates\\nswimming\\n' > class.txt`,`printf 'yoga\\nzumba\\nswimming\\n' > class.txt`,`printf 'yoga\\nswimming\\n' > class.txt`],hints:[`For each option, write out class.txt after the edit and compare it with the original three lines, marking removed, added and unchanged lines.`,`After @@, -1,3 and +1,3 give the starting line and line count of the hunk before and after the change. Unchanged context lines count toward these numbers too.`],explanation:`git diff shows changes not yet added as a diff, and grep "^@@" on the last line keeps only the lines of now.diff that start with @@. @@ -1,3 +1,3 @@ is a range meaning that 3 lines starting at line 1 before the change become 3 lines starting at line 1 after it, and this count includes unchanged context lines as well as removed and added lines. Changing pilates to zumba puts -pilates and +zumba in the same place, so there are still 3 lines after the change, and swapping yoga and pilates removes -yoga from the top and adds +yoga after pilates, again 3 lines, so both edits give @@ -1,3 +1,3 @@. Appending boxing makes the after-range 4 lines (+1,4), and deleting pilates makes it 2 lines (+1,2), so the second count differs. Rewriting the original contents unchanged leaves no difference, so git diff writes nothing and grep shows no line. In printf, \\n marks a line break, so the text after printf is split into lines and written to the file anew, and echo "text" >> file appends a line to the end. If the count after @@ in a diff an AI shows you is larger than the first, you can read right away that the edit added lines.`,option_explanations:[`yoga leaves the top and comes back after pilates, still 3 lines after the change, so @@ -1,3 +1,3 @@ appears.`,`boxing is appended at the end, so the after-range becomes 4 lines and @@ -1,3 +1,4 @@ appears.`,`The contents equal the original, so git diff has no difference to write, now.diff is empty and the last command shows nothing.`,`zumba takes the place of the removed pilates, still 3 lines after the change, so @@ -1,3 +1,3 @@ appears.`,`pilates is deleted, so the after-range becomes 2 lines and @@ -1,3 +1,2 @@ appears.`]},"git-diff-15@v1":{title:`Diff stats of a delivery order file`,prompt:`In the delivery route repository you created an order tally file and also left a driver memo. Run the commands below in order and choose the output of the last command.`,code:`# ~/delivery/  ← current directory
# └── route.txt
# Current directory is a git repository.
# Committed above files as "delivery route"
echo "12 orders" > orders.txt
git add orders.txt
echo "2 cancelled" >> orders.txt
echo "driver memo" > memo.txt
git diff --stat`,choices:[`(no output)`,` memo.txt   | 1 +
 orders.txt | 1 +
 2 files changed, 2 insertions(+)`,` orders.txt | 2 ++
 1 file changed, 2 insertions(+)`,` orders.txt | 1 +
 1 file changed, 1 insertion(+)`],answer:` orders.txt | 1 +
 1 file changed, 1 insertion(+)`,hints:[`Separate where each of the two lines of orders.txt is (the staging area or the working folder), and whether memo.txt is a file Git tracks.`,`Recall what plain git diff compares with what, and how --stat counts that difference as lines per file.`],explanation:`Plain git diff compares the working folder with the staging area and shows only changes not yet added. orders.txt was added when it had the single line 12 orders, so that content is staged, and only 2 cancelled, appended afterwards, differs from the staging area. So --stat counts only one added line in orders.txt and shows orders.txt | 1 + and 1 file changed, 1 insertion(+). memo.txt, never added, is a new file Git does not track, so it does not appear in git diff. Once a new file is added it is tracked, so later edits appear in git diff like any other file, and the first line that was added shows in git diff --staged. With git diff HEAD, which compares directly with the last commit, both lines of orders.txt would be counted, giving 2 ++. echo "text" > file writes the file anew with that text, and >> appends a line to the end. Remember that if an AI creates a new file, adds it and edits it again, git diff shows only the edits made after the add.`,choice_feedback:{"(출력 없음)":`Did you think a new file does not appear in git diff even after it is added?`," memo.txt   | 1 +\n orders.txt | 1 +\n 2 files changed, 2 insertions(+)":`Did you think git diff also shows new files that were never added?`," orders.txt | 2 ++\n 1 file changed, 2 insertions(+)":`Did you think plain git diff compares with the last commit?`}},"git-branch-15@v1":{title:`A bakery event flyer on its own branch`,prompt:`On the event branch of the bakery repository, you created the event flyer flyer.txt. Select all options where, after doing the work in the blank and moving to main, the final ls shows only menu.txt. The default branch of this repository is main.`,code:`# ~/bakery/  ← current directory
# └── menu.txt
# menu.txt contents:
#   red bean bun
# Current directory is a git repository.
# Committed above files as "menu board"
git switch -c event
echo "buy one get one" > flyer.txt
____
git switch main
ls`,choices:[`git add flyer.txt`,`git add flyer.txt
git commit -m "event flyer"`,`git add flyer.txt
git switch main
git commit -m "event flyer"`,`git add flyer.txt
git commit -m "event flyer"
git merge main`,`git add flyer.txt
git commit -m "event flyer"
echo "cream bun" >> menu.txt`],hints:[`Next to each option, write down whether flyer.txt was committed and, if so, which branch was current at that moment.`,`A commit lands only on the branch current at that moment, and uncommitted files come along when you switch branches. Also recall which way merge brings commits.`],explanation:`A commit lands only on the branch current at that moment, and git switch main replaces the working folder's files with main's last commit. Files and changes not yet committed belong to no branch, so they stay in the working folder and come along when you switch. If flyer.txt is added and committed on event, the file exists only in event's commit, so moving to main removes it from the working folder and ls shows only menu.txt. git merge main after the commit brings main's commits into the current branch, event, so it only prints "Already up to date.", meaning there is nothing to bring, and main stays the same. The cream bun line added to menu.txt after the commit is uncommitted, but it does not clash with main's menu.txt, so it comes along as it is, and ls still shows only menu.txt. flyer.txt that was only added is not committed yet, so it comes along to main, and if you switch to main with it staged and then commit, the commit lands on main and flyer.txt remains. echo "text" > file writes the file anew with that text, >> appends a line to the end, and ls lists the files in the current folder. If a file an AI created on a branch also shows up on main, first check whether it was committed and on which branch.`,option_explanations:[`flyer.txt that was only added is not committed yet, so it comes along to main and ls shows flyer.txt and menu.txt together.`,`flyer.txt is committed on event, so it leaves the working folder on main and ls shows only menu.txt.`,`It switches to main with the file staged and commits there, so flyer.txt is in main's commit and ls shows both files.`,`merge main has nothing to bring and prints only "Already up to date."; flyer.txt is only on event, so ls shows only menu.txt.`,`flyer.txt is committed on event and the cream bun edit does not clash, so it comes along and ls shows only menu.txt.`]},"git-branch-16@v1":{title:`A fruit shop sale draft between branches`,prompt:`You left the sale draft sale.txt uncommitted, meaning to continue it on the sale branch, and in the meantime went to main, fixed the apple price, committed and came back. The last line shows the files in the current folder and then the commit messages of the main branch, but when you came back to sale, sale.txt was gone. Choose the line that is wrong as written. The default branch of this repository is main.`,code:`# ~/fruit/  ← current directory
# └── price.txt
# price.txt contents:
#   apple 1000
# Current directory is a git repository.
# Committed above files as "price list"
git switch -c sale
echo "sale draft" > sale.txt
git switch main
echo "apple 1200" > price.txt
git add .
git commit -m "price update"
git switch sale
ls; git log --format=%s main`,hints:[`Line by line, write down the current branch and the state of sale.txt (uncommitted, or in which branch's commit).`,`Uncommitted files come along when you switch branches, and switching replaces the working folder with that branch's last commit. Also recall what goes into a commit.`],explanation:`git switch -c sale moved to sale and sale.txt was created, but it was not committed, so after git switch main on line 9, sale.txt stays in the working folder and comes along to main. git add . on line 11 stages every changed and new file in the current folder, so sale.txt, which came along, is staged together with price.txt, and the commit on line 12 puts both in main's price update commit. After that, git switch sale replaces the working folder with sale's last commit, and since sale's commit has no sale.txt, it leaves the working folder. If line 11 becomes git add price.txt, the price update commit holds only price.txt, and the uncommitted sale.txt comes along again when you return to sale, so ls shows both files (price.txt goes back to sale's committed contents, apple 1000). Uncommitted files only travel along when you switch branches; they do not move over to that branch for good, so line 9 is right, and commit records only what is staged, so line 12 is also right as written. git log --format=%s main shows the commit messages of the main branch, newest first. If an AI suggests git add . for an urgent fix on another branch, first check with git status that work files that came along will not be committed too.`,choice_feedback:{9:`Did you think git switch main moves the uncommitted sale.txt over to main so it no longer stays with sale?`,12:`Did you think git commit -m records every new file in the working folder regardless of the staging area?`}},"git-remote-14@v1":{title:`Untracking a band room mixer config`,prompt:`To stop Git from managing the personal mixer settings mixer.txt that were accidentally committed to the band repository, you ran the commands below. Choose the output of the last line.`,code:`# ~/band/  ← current directory
# ├── mixer.txt
# └── songs.txt
# Current directory is a git repository.
# Committed above files as "song list"
git rm --cached mixer.txt
git commit -m "exclude mixer settings"
git status --short; ls`,hints:[`After the commit, check in turn whether mixer.txt is still in the folder, whether Git still tracks it, and whether any rule says to ignore it.`,`Recall what git rm --cached does to the file on your computer and to Git's tracked list, and how Git classifies the file after the commit.`],explanation:`git rm --cached file removes the file from Git's management in the next commit and leaves the file on your computer as it is. After the commit, the removal is recorded and the D mark disappears, but mixer.txt is still in the folder, so it is now a new file Git does not track and shows as ?? mixer.txt in git status --short. Untracking and ignoring are different things; to hide it from the status as well, you must write mixer.txt in .gitignore. With git rm without --cached, the file would also be deleted and ls would show only songs.txt. ls lists the files in the current folder, and A; B runs B after A. When an AI tells you to remove personal settings or a secret file from the repository, check that it uses git rm --cached and also commits the name in .gitignore.`,choice_feedback:{"mixer.txt  songs.txt":`Did you think untracking with git rm --cached makes Git ignore the file from then on, so it does not appear in the status?`,"D  mixer.txt\n?? mixer.txt\nmixer.txt  songs.txt":`Did you think the removal mark D stays in the status even after the commit?`,"songs.txt":`Did you think mixer.txt on your computer is deleted even with --cached?`}},"git-remote-15@v1":{title:`New library arrivals versus a pushed return log`,prompt:`After a teammate pushed a return log to the server (server.git), you committed new arrivals without receiving that commit. Select all commands that, placed in the blank, make the final git status -sb show ## main...origin/main [ahead 1]. The default branch of this repository is main.`,code:`# ~/
# └── library/  ← current directory
#     └── books.txt
# Current directory is a git repository.
# Committed above files as "book list"
git clone --bare . ~/server.git
git remote add origin ~/server.git
git push -u origin main
# A teammate pushes to the server
git clone ~/server.git ~/team
cd ~/team
echo "3 books returned" > return.txt
git add return.txt
git commit -m "return log"
git push
cd ~/library
echo "2 new books" >> books.txt
git commit -am "new arrivals"
____
git status -sb`,hints:[`For each option, count separately which commit origin/main points to after it runs and how many commits in your main are not on the server.`,`status -sb compares with the origin/main last fetched. Recall how fetching and each way of combining change origin/main and the number of your commits missing from the server.`],explanation:`The first line of git status -sb compares your main with the origin/main last fetched, showing the number of your commits not yet on the server as ahead and the number of server commits fetched but not combined as behind. git pull --rebase receives the server's return log and restacks new arrivals on top of it, so new arrivals is the only commit missing from the server: [ahead 1]. git push is refused because the server has a commit you have not received, and it fetches nothing, so origin/main stays the same and [ahead 1] appears as at the start. git fetch moves only origin/main up to the return log and leaves your main alone, giving [ahead 1, behind 1]. git pull --no-rebase, and git merge origin/main after fetch, make a new merge commit joining the two lines, so two commits, new arrivals and the merge commit, are missing from the server: [ahead 2]. Even with the same [ahead 1], after pull --rebase your commit follows the end of the server history and push is accepted, but after a refused push you still have not received the server commit. git clone --bare . ~/server.git copies only the current repository's history to serve as the server, and cd changes the current location. If an AI tells you a push was refused, do not go by the ahead number in the status alone; first receive the server history with fetch or pull.`,option_explanations:[`fetch moves origin/main up to the return log and leaves your main as it is, so [ahead 1, behind 1] appears.`,`A new merge commit is made, so together with new arrivals two commits are missing from the server and [ahead 2] appears.`,`new arrivals is restacked on top of the return log, so only one commit is missing from the server and [ahead 1] appears.`,`It fetches and then makes a merge commit, so two commits are missing from the server and [ahead 2] appears.`,`The server has a commit you have not received, so push is refused, origin/main stays and [ahead 1] appears.`]},"git-conflict-15@v1":{title:`Spring and summer choir roster merge`,prompt:`You meant to make a merge commit "merge rosters" that keeps both Seoyeon, who joined in spring (spring branch), and Doyun, who joined in summer (main). After the merge stopped with a conflict, you tidied up and committed, but the roster shown by the last line had no Doyun. The last line shows roster.txt and then the last commit message. Choose the line that is wrong as written. The default branch of this repository is main.`,code:`# ~/choir/  ← current directory
# └── roster.txt
# roster.txt contents:
#   Hajun
# Current directory is a git repository.
# Committed above files as "member roster"
git switch -c spring
echo "Seoyeon" >> roster.txt
git commit -am "spring joiners"
git switch main
echo "Doyun" >> roster.txt
git commit -am "summer joiners"
git merge spring
git checkout --theirs roster.txt
git add roster.txt
git commit -m "merge rosters"
cat roster.txt; git log -1 --format=%s`,hints:[`After the merge stops, write down line by line how the contents of roster.txt change and whether those contents are committed as they are.`,`Recall what each way of tidying a conflicted file leaves in the file, and what add and commit record from that file.`],explanation:`spring and main added different lines at the same place in roster.txt (after Hajun), so the merge on line 13 stops with a conflict. git checkout --theirs on line 14 picks the content of the branch being merged in, spring, so the file becomes spring's Hajun, Seoyeon, and Doyun, added by main, is dropped. Line 15's add marks it resolved and line 16 makes the merge commit, so a commit is made, but contrary to the plan to keep both people, a roster without Doyun is committed. If line 14 instead writes the file anew with the three lines you want, as in printf 'Hajun\\nSeoyeon\\nDoyun\\n' > roster.txt, the markers are gone and both people stay, so the same add and commit complete merge rosters. --ours and --theirs pick one side and drop lines found only on the other side, so to keep both sides you must rewrite the file yourself. commit -am on line 12 included the change to the tracked roster.txt and committed Doyun on main, and the merge on line 13 brings in spring's commit and joins the two lines without overwriting main's commit. In printf, \\n marks a line break, and A; B runs B after A. If an AI suggests resolving a conflict with --theirs, first check whether it is fine to lose the lines that existed only on your side.`,choice_feedback:{12:`Did you think commit -am does not include newly added lines, so Doyun never got into main's commit?`,13:`Did you think git merge spring overwrote main's roster with spring's, so Doyun disappeared?`,15:`Did you think git add staged only the incoming side's line out of the two conflicting lines?`}},"git-undo-15@v1":{title:`Meeting notes and a work plan`,prompt:`You staged a chatter line wrongly added to notes.txt with git add . as well. You want the chatter line left in neither the staging area nor the working folder, and only the plan.txt change recorded as an "add plan" commit. Use each of the three lines below once and stack them in the order they should run.`,code:`# ~/office/  ← current directory
# ├── notes.txt
# └── plan.txt
# notes.txt contents:
#   meeting notes
# Current directory is a git repository.
# Committed above files as "start work"
echo "lunch menu chatter" >> notes.txt
echo "Fri: report due" >> plan.txt
git add .`,choices:[`git commit -m "add plan"`,`git restore notes.txt`,`git restore --staged notes.txt`],hints:[`At the moment each line runs, write down where the chatter line remains: the staging area or the working folder.`,`Recall what git restore without --staged returns the working folder to, and which moment's staging area a commit records.`],explanation:`git restore file discards working-folder changes and returns the file to the staged content. The chatter line is already staged by git add ., so running git restore notes.txt first changes nothing, because the staged content also has the chatter line. So first unstage it with git restore --staged notes.txt, returning the staging area to meeting notes from the last commit, and then discard the chatter line in the working folder with git restore notes.txt. A commit records only what is staged at that moment, so once notes.txt is unstaged, add plan holds only plan.txt whether the commit comes before or after the restore. If restore runs first, the chatter line stays in the working folder and M shows in the second status column, and if the commit runs first, the chatter line is committed in add plan too. The . in git add . is the current folder, so it stages every changed file. If an AI gives you only git restore to undo a mistaken add, remember that a change already staged must first be unstaged with --staged.`},"git-undo-16@v1":{title:`Checking out an older theater program file`,prompt:`An AI gave you a command to return the show listing changed in the last commit to the previous commit's contents. Run the commands below in order and choose the output of the last line.`,code:`# ~/theater/  ← current directory
# └── program.txt
# program.txt contents:
#   show: Hamlet
# Current directory is a git repository.
# Committed above files as "show listing"
echo "show: Macbeth" > program.txt
git commit -am "change show"
git checkout HEAD~1 -- program.txt
git status --short; cat program.txt`,choices:[` M program.txt
show: Hamlet`,`M  program.txt
show: Hamlet`,`show: Hamlet`,`show: Macbeth`],answer:`M  program.txt
show: Hamlet`,hints:[`After the command, separate what program.txt contains in the working folder and in the staging area, and whether the commit history changed.`,`Recall what changes when git checkout is given a commit and -- file, and what each of the two columns of git status --short compares.`],explanation:`HEAD~1 is the commit right before HEAD, that is, the show listing commit. git checkout HEAD~1 -- program.txt brings that commit's program.txt into the working folder and also stages the same content. So the file returns to show: Hamlet, and the staged content differs from the last commit (Macbeth from change show), so M appears in the first column of git status --short. With git restore --source=HEAD~1 program.txt, which brings in the same file, only the working folder would change and M would appear in the second column. This command only brings in one file and does not roll back the commit history, so the status does not become clean as with reset --hard; nor does it just display the old content like git show HEAD~1:program.txt, because it actually changes the file. Since M is in the first column, running git commit now would commit the content returned to Hamlet right away. If an AI suggests git checkout commit -- file, remember that the restored content is also staged and goes into the next commit.`,choice_feedback:{" M program.txt\n공연: 햄릿":`Did you think git checkout HEAD~1 -- file changes only the working folder, like restore --source?`,"공연: 햄릿":`Did you think git checkout HEAD~1 -- file rolls the commit back too, like reset --hard, leaving a clean status?`,"공연: 맥베스":`Did you think git checkout HEAD~1 -- file only shows the old content, like git show, without changing the file?`}},"git-history-15@v1":{title:`Commits unique to a shop coupon branch`,prompt:`While the coupon feature was being built on the coupon branch, a payment fix appeared on main. Run the commands below in order and choose the output of the last command. The default branch of this repository is main.`,code:`# ~/shop/  ← current directory
# ├── cart.txt
# └── pay.txt
# Current directory is a git repository.
# Committed above files as "start shop"
git switch -c coupon
echo "coupon entry" >> cart.txt
git commit -am "coupon feature"
git switch main
echo "card payment" >> pay.txt
git commit -am "payment fix"
git switch coupon
git merge --no-edit main
git log --format=%s main..coupon`,choices:[`Merge branch 'main' into coupon
coupon feature`,`coupon feature`,`Merge branch 'main' into coupon
coupon feature
payment fix`,`(no output)`],answer:`Merge branch 'main' into coupon
coupon feature`,hints:[`After the merge, write down the commits reachable from coupon and from main, and compare the two lists.`,`A..B means the commits reachable from B but not from A. Recall how a work branch's history continues after main is merged into it.`],explanation:`git log main..coupon shows, newest first, the commits reachable from coupon minus those also in main, that is, the commits only on coupon. Running git merge --no-edit main on coupon receives main's payment fix and creates a new merge commit on coupon, Merge branch 'main' into coupon, joining the two lines. payment fix was made on main and is in main, so it is excluded, while the merge commit and coupon feature are not in main, so they remain. So the output is two lines: Merge branch 'main' into coupon and coupon feature. Receiving main does not make the two branches equal; only coupon now contains main's commits, and main still has neither coupon feature nor the merge commit. The reversed coupon..main would show nothing, because main has no commits of its own. This range is also the list of commits that would newly enter main when coupon is merged into it, so when an AI says it has tidied a work branch, you can first check what would enter main with git log main..branch.`,choice_feedback:{"쿠폰 기능":`Did you think the merge commit created by receiving main is not in the range because it was not made on coupon?`,"Merge branch 'main' into coupon\n쿠폰 기능\n결제 수정":`Did you think payment fix, which entered coupon through the merge, also counts as a commit only on coupon?`,"(출력 없음)":`Did you think merging main into coupon makes the two histories equal, leaving no commits to show?`}},"git-stash-16@v1":{title:`Clearing hotel room stash notes`,prompt:`In a hotel room management repository, run the commands below in order and choose the output of the last line. The default branch of this repository is main.`,code:`# ~/hotel/  ← current directory
# ├── rooms.txt
# └── staff.txt
# rooms.txt contents:
#   room 101 cleaned
# staff.txt contents:
#   3 on day shift
# Current directory is a git repository.
# Committed above files as "room status"
echo "room 102 under inspection" >> rooms.txt
git stash push -m "inspection memo"
git switch -c night
echo "2 on night shift" >> staff.txt
git stash push -m "shift memo"
git switch main
git stash clear
git stash list; cat rooms.txt`,choices:[`stash@{0}: On night: shift memo
room 101 cleaned`,`stash@{0}: On main: inspection memo
room 101 cleaned`,`stash@{0}: On night: shift memo
stash@{1}: On main: inspection memo
room 101 cleaned`,`room 101 cleaned`],answer:`room 101 cleaned`,hints:[`Write down which entries piled up in the stash just before the last line runs, and on which branch each was stashed.`,`Recall what pop, apply, drop and clear each do to the working folder and the list, and whether each branch has its own list.`],explanation:`git stash push -m puts uncommitted changes in the stash with a note and returns the working folder to the last commit. The stash is not kept per branch, so inspection memo, stashed on main, and shift memo, stashed on night, pile up in one list. git stash clear deletes every entry in this list, so both entries disappear no matter which branch they were stashed on, and the stashed changes do not come back to the working folder either. So git stash list shows nothing, and cat shows only the single line room 101 cleaned from rooms.txt. With git stash drop and no number, only the top entry, shift memo, would be deleted, leaving inspection memo. echo "text" >> file appends a line to the end of the file, and A; B runs B after A. If an AI gives you git stash clear to tidy the stash, every change you have not taken out disappears too, so first check the remaining entries with git stash list.`,choice_feedback:{"stash@{0}: On night: 근무 메모\n101호 청소 완료":`Did you think git stash clear deletes only the entries stashed on the current branch, main?`,"stash@{0}: On main: 점검 메모\n101호 청소 완료":`Did you think git stash clear deletes only the top entry, like drop without a number?`,"stash@{0}: On night: 근무 메모\nstash@{1}: On main: 점검 메모\n101호 청소 완료":`Did you think git stash clear only tidies the working folder and keeps the entries in the stash?`}},"git-remote-16@v1":{title:`Orchard market sales on two copies`,prompt:`The orchard ledger is kept in two places: orchard (acting as the server) and its copy, tablet. Run the commands below in order and choose the output of the last command.`,code:`# ~/
# └── orchard/  ← current directory
#     ├── harvest.txt
#     └── market.txt
# orchard/harvest.txt contents:
#   pears 30 boxes
# orchard/market.txt contents:
#   weekday sales log
# Current directory is a git repository.
# Committed above files as "orchard ledger"
git clone ~/orchard ~/tablet
echo "apples 40 boxes" >> harvest.txt
git commit -am "apple harvest"
cd ~/tablet
echo "Saturday market sales" >> market.txt
git pull --rebase
git commit -am "market sales"
git log --format=%s`,choices:[`market sales
apple harvest
orchard ledger`,`apple harvest
orchard ledger`,`market sales
orchard ledger`,`orchard ledger`],answer:`market sales
orchard ledger`,hints:[`Follow line by line how tablet's history and working folder change. In particular, check the state of tablet's working folder at the moment git pull --rebase runs.`,`pull --rebase receives the server's new commits and restacks your commits on top of them. Recall what this command does when there are uncommitted changes.`],explanation:`git clone ~/orchard ~/tablet copies orchard to tablet, and tablet remembers orchard as origin. After that, an apple harvest commit appears in orchard, but tablet has not received it yet. When git pull --rebase runs in tablet with market.txt edited, there are uncommitted changes, so pull --rebase does not start and only reports an error asking you to commit or stash the changes first (cannot pull with rebase: You have unstaged changes). It does not fetch the server's commit either, so apple harvest does not come in, and the market sales edit, which stays as it was, is committed on top of orchard ledger by the following git commit -am. So git log --format=%s shows, newest first, market sales and orchard ledger. Had market sales been committed before git pull --rebase, it would have received apple harvest and restacked market sales on top, showing three lines. cd changes the current location, and echo "text" >> file appends a line to the end of the file. If an AI gives you git pull --rebase to get the server's new commits, first check with git status --short for uncommitted changes, and if there are any, commit them before running it.`,choice_feedback:{"장터 매출\n사과 수확\n과수원 장부":`Did you think git pull --rebase fetches the server's apple harvest even with uncommitted changes?`,"사과 수확\n과수원 장부":`Did you think git pull --rebase discards uncommitted changes and fetches the server history?`,"과수원 장부":`Did you think the refused git pull --rebase also erases uncommitted changes?`}},"git-branch-17@v1":{title:`Merging a yoga weekend class back into main`,prompt:`While a weekend class was being set up on the weekend branch of the yoga studio repository, a discount notice appeared on main. Run the commands below in order and choose the output of the last command. The default merge commit message is Merge branch 'merged-branch-name' when merging on main, and Merge branch 'main' into current-branch-name when merging main on a branch other than main. The default branch of this repository is main.`,code:`# ~/yoga/  ← current directory
# ├── class.txt
# └── fee.txt
# class.txt contents:
#   weekday 7pm yoga
# fee.txt contents:
#   monthly fee 70000 won
# Current directory is a git repository.
# Committed above files as "open studio"
git switch -c weekend
echo "Saturday 9am yoga" >> class.txt
git commit -am "add weekend class"
git switch main
echo "family discount 10%" >> fee.txt
git commit -am "discount notice"
git switch weekend
git merge --no-edit main
git switch main
git merge --no-edit weekend
git log -1 --format=%s`,choices:[`Merge branch 'weekend'`,`Merge branch 'main' into weekend`,`discount notice`,`add weekend class`],answer:`Merge branch 'main' into weekend`,hints:[`At the moment the last merge runs, write down which commit main and weekend each point to, and whether main has commits weekend does not know.`,`If the current branch has no new commits in the meantime, merge moves it forward to the incoming branch's commit; if both sides have new commits, it makes a merge commit joining the two lines.`],explanation:`After weekend and main split by each stacking a commit, running git merge --no-edit main on weekend creates a merge commit on weekend, Merge branch 'main' into weekend, joining the two lines. Through that merge commit, weekend now also contains main's discount notice, so main has no new commit that weekend lacks. So when you go back to main and run git merge --no-edit weekend, no new merge commit is made; it is a fast-forward that simply moves main forward to the last commit weekend points to. git log -1 --format=%s shows the message of main's most recent commit, so Merge branch 'main' into weekend appears. Had main not been merged into weekend first, this merge would have created a new Merge branch 'weekend' commit. echo "text" >> file appends a line to the end of the file. This is why an AI tells you to receive main's changes on a work branch first: once received, the merge on main ends with just a forward move and no new commit.`,choice_feedback:{"Merge branch 'weekend'":`Did you think that since both sides had commits after splitting, merging weekend on main also creates a new merge commit?`,"할인 공지":`Did you think that since weekend already received main, merging weekend on main brings nothing?`,"주말반 개설":`Did you think the merge on main moves main only up to add weekend class, the commit made directly on weekend?`}},"git-undo-17@v1":{title:`Splitting a dental notice commit`,prompt:`An AI put changes to clinic hours and fees together in one commit, update guide. You meant to cancel this commit and record it again split in two: hours.txt as clinic hours and fee.txt as fees. The last line shows the list of commit messages, but update guide was still there and the clinic hours and fees commits were not made. Choose the line that is wrong as written.`,code:`# ~/dental/  ← current directory
# ├── fee.txt
# └── hours.txt
# fee.txt contents:
#   fee guide
# hours.txt contents:
#   weekdays 9-18
# Current directory is a git repository.
# Committed above files as "dental guide"
echo "Saturday 9-13" >> hours.txt
echo "scaling 15000 won" >> fee.txt
git commit -am "update guide"
git reset --soft
git restore --staged fee.txt
git commit -m "clinic hours"
git add fee.txt
git commit -m "fees"
git log --format=%s`,hints:[`After each line runs, write down in order the top commit of the history and the files in the staging area.`,`Recall what reset --soft, restore --staged and commit each change: the history or the staging area.`],explanation:`git commit -am on line 12 put the changes to both files in one commit, update guide. git reset --soft on line 13 names no commit to go back to, so it uses HEAD, the current update guide commit. The branch stays where it is, so nothing is cancelled, and the staging area and working folder stay the same as the last commit. So restore --staged on line 14 has nothing to unstage, the commits on lines 15 and 17 have no changes to record and are not made, and only update guide and dental guide remain in the history. If line 13 becomes git reset --soft HEAD~1, only update guide is cancelled and both changes stay staged, so you unstage only fee.txt, commit clinic hours, stage fee.txt again and commit fees. --staged only unstages and keeps the edits in the working folder, and after reset --soft the changes are staged, so a commit without -a records them; lines 14 and 15 are right as written. echo "text" >> file appends a line to the end of the file. If an AI gives you git reset --soft to cancel a commit, check that the commit to go back to, such as HEAD~1, is written too.`,choice_feedback:{14:`Did you think restore --staged on line 14 discarded the fee.txt change, leaving nothing for the fees commit?`,15:`Did you think the commit on line 15 lacks -a, so the hours.txt change was not included?`}},"git-commit-16@v1":{title:`A bike rental guide and its server copy`,prompt:`The bike rental shop repository is linked to the server (server.git) and pushed. Select all options where, after the work in the blank, the final git status -sb shows only one line: ## main...origin/main [ahead 1]. The first line of git status -sb briefly shows the difference between the current branch and origin/main. Each option runs separately from the same starting state. The default branch of this repository is main.`,code:`# ~/
# └── bike/  ← current directory
#     ├── parts.txt
#     └── rental.txt
# bike/parts.txt contents:
#   3 chains
# bike/rental.txt contents:
#   8 standard bikes
# Current directory is a git repository.
# Committed above files as "rental guide"
git clone --bare . ~/server.git
git remote add origin ~/server.git
git push -u origin main
____
git status -sb`,choices:[`echo "5 helmets" >> parts.txt
git commit -am "helmets in"`,`git commit --amend -m "bike rental guide"`,`echo "5 helmets" >> parts.txt
git add parts.txt
git commit --amend --no-edit`,`echo "5 helmets" >> parts.txt
git commit -am "helmets in"
git commit --amend -m "5 helmets in"`,`echo "5 helmets" >> parts.txt`],hints:[`For each option, count separately the commits only in your main and the commits only in origin/main after the work.`,`--amend rewrites the last commit as a new commit, and git status -sb compares your main with origin/main.`],explanation:`git clone --bare . ~/server.git copies only the current repository's history to serve as the server, and after linking with git push -u origin main, your main and origin/main point to the same rental guide commit. Stacking a new commit on top leaves one commit missing from the server: [ahead 1]. But --amend rewrites the last commit as a new commit, so amending rental guide, which is already on the server, leaves the rewritten commit in your main and the old rental guide in origin/main; the two histories split and [ahead 1, behind 1] appears. It is the same whether you change only the message (-m) or fold in a file (--no-edit). On the other hand, amending helmets in, which has not been pushed yet, has nothing to do with the server history, so it stays [ahead 1]. Uncommitted changes are not counted in ahead; they show separately as M parts.txt on the line below. Pushing such a split history is refused because it cannot be appended to the end of the server history. echo "text" >> file appends a line to the end of the file. If an AI gives you git commit --amend to fix a commit message, first check with git status -sb whether that commit has already been pushed.`,option_explanations:[`One helmets in commit is stacked on rental guide, so only one commit is missing from the server: [ahead 1].`,`It rewrites rental guide, already on the server, so your new commit and the old one on origin/main split: [ahead 1, behind 1].`,`It folds the helmet edit into rental guide as a new commit, splitting from the old commit on origin/main: [ahead 1, behind 1].`,`It rewrites the unpushed helmets in, so rental guide is untouched and one commit is missing from the server: [ahead 1].`,`Uncommitted edits are not counted in ahead, so the first line is ## main...origin/main and M parts.txt appears below it.`]},"git-undo-18@v1":{title:`Undoing a pushed laundry price rise`,prompt:`You pushed the price rise commit of the laundry repository to the server (server.git), and a teammate also received that history in the copy team. But the price rise was a mistake, and you want to undo it. Select all options where, after the work in the blank, pushing with git push and receiving with git pull in team, the final cat shows shirt 3000. Each option runs separately from the same starting state. The default branch of this repository is main.`,code:`# ~/
# └── laundry/  ← current directory
#     └── price.txt
# laundry/price.txt contents:
#   shirt 3000
# Current directory is a git repository.
# Committed above files as "laundry prices"
git clone --bare . ~/server.git
git remote add origin ~/server.git
echo "shirt 4000" > price.txt
git commit -am "raise prices"
git push -u origin main
git clone ~/server.git ~/team
____
git push
cd ~/team
git pull
cat price.txt`,choices:[`git reset --hard HEAD~1`,`git revert --no-edit HEAD`,`git restore --source=HEAD~1 price.txt
git commit -am "restore prices"`,`git restore --source=HEAD~1 price.txt`,`echo "shirt 3000" > price.txt
git commit -am "restore prices"`],hints:[`For each option, work out whether there is a new commit to send at the moment of git push, and whether it would be appended to the end of the server history.`,`revert stacks one new commit that undoes a change, and reset moves the branch to an old commit. Also recall when a push is accepted.`],explanation:`raise prices is a commit already on the server and in team. A push is accepted only when your commits can be appended to the end of the server history, so a pushed commit should not be erased from history; you must stack one more commit that undoes it for it to reach your teammate. git revert --no-edit HEAD makes a Revert commit that applies raise prices in reverse, and bringing back the previous price with restore --source=HEAD~1 and committing, or editing it to shirt 3000 yourself and committing, also appends a new commit to the end of the server history. So the push is accepted, pull in team receives that commit and shirt 3000 appears. reset --hard HEAD~1 erases raise prices only from your history, leaving no commit to append to the end of the server history, so the push is refused, and restore --source alone makes no commit, so there is nothing to send. In both cases, shirt 4000 stays on the server and in team. git clone --bare . ~/server.git copies only the current repository's history to serve as the server, cd changes the current location, and cat shows the file contents. If an AI suggests erasing an already pushed commit with git reset, use git revert, which does not erase history shared with teammates.`,option_explanations:[`It erases raise prices only from your history, leaving nothing to append to the server, so push is refused and team keeps shirt 4000.`,`A new commit applying raise prices in reverse is appended and pushed, and team receives it, so its price.txt becomes shirt 3000.`,`It brings back the previous commit's price as a new commit, so push is accepted and team's price.txt becomes shirt 3000.`,`Only your working-folder price.txt changes to shirt 3000 with no commit, so nothing is pushed and team keeps shirt 4000.`,`A new commit changing it to shirt 3000 is appended and pushed, and team receives it, so its price.txt becomes shirt 3000.`]},"git-status-13@v1":{title:`Preparing a salt bread launch`,prompt:`Using commands an AI gave you, you committed new-menu preparations to the bakery repository. Run the commands below in order and choose the output of the last command.`,code:`# ~/bakery/  ← current directory
# ├── menu.txt
# └── price.txt
# Current directory is a git repository.
# Committed above files as "open bakery"
echo "salt bread" >> menu.txt
git add menu.txt
echo "salt bread 3000" >> price.txt
echo "opens at 8am" > hours.txt
git add price.txt notice.txt hours.txt
git commit -m "launch salt bread"
git status --short`,choices:[`(no output)`,`?? hours.txt`,` M menu.txt
 M price.txt
?? hours.txt`,` M price.txt
?? hours.txt`],answer:` M price.txt
?? hours.txt`,hints:[`Work out line by line which files are staged at the moment the commit on line 11 runs.`,`Recall what happens to the other names given to git add, and to files added earlier, when one of the names is a file that does not exist.`],explanation:`git add on line 7 stages the change to menu.txt first. git add on line 10 checks all three names before staging any of them, and notice.txt is neither in the working folder nor tracked by Git, so it stops with the error fatal: pathspec 'notice.txt' did not match any files. At that point it stages neither of the correctly named price.txt and hours.txt, but menu.txt, staged earlier on line 7, stays staged. So the commit on line 11 holds only menu.txt, and the final status shows price.txt with M in the second column, as before the add, and the untracked new file hours.txt (??). If you assume it skips only the missing name, you pick nothing remaining; if you assume it stages from the front and stops at the missing name, you pick only hours.txt remaining; and if you assume a failed add also unstages files added earlier, you pick menu.txt remaining too. echo "text" >> file appends a line to the end of the file, and > writes the file anew with that text. If a git add from an AI fails because it includes the name of a file not created yet, fix the names, run add again and then commit.`,choice_feedback:{"(출력 없음)":`Did you think git add skips only the missing name notice.txt and stages price.txt and hours.txt?`,"?? hours.txt":`Did you think git add stages from the front and stops where it meets the missing name, so price.txt gets staged?`," M menu.txt\n M price.txt\n?? hours.txt":`Did you think that when add stops with an error, the separately added menu.txt is unstaged too, so no commit is made?`}},"git-conflict-16@v1":{title:`Status of festival booth and stage files mid-merge`,prompt:`Run the commands below in order and choose the output of the last command. The default branch of this repository is main.`,code:`# ~/festival/  ← current directory
# ├── booth.txt
# └── stage.txt
# booth.txt contents:
#   10 booths
# stage.txt contents:
#   opening show
# Current directory is a git repository.
# Committed above files as "festival prep"
git switch -c night
echo "12 booths" > booth.txt
echo "fireworks" >> stage.txt
git commit -am "night event"
git switch main
echo "8 booths" > booth.txt
git commit -am "fewer booths"
git merge night
git status --short`,hints:[`After the merge stops, compare separately how each of the two files was changed on each branch.`,`Recall which hunks get conflict markers, and in which column of the short status a file merged without conflict shows during the merge, and as what.`],explanation:`night changed the booth count in booth.txt to 12 and added fireworks to stage.txt, and main changed the same booth.txt line to 8. git merge night merges files hunk by hunk: that line of booth.txt was changed differently on both sides and conflicts, while stage.txt was changed only by night, so fireworks merges in without conflict. The merge stops because of booth.txt, but stage.txt, merged without conflict, is already staged, so it shows as M in the first column of git status --short, and booth.txt shows as UU. Even during a conflict, a merged file does not vanish from the status or stay only in the working folder, and a file changed on one side only does not become UU. If you tidy booth.txt in this state, add it and commit, the fireworks in stage.txt go into the same merge commit. echo "text" > file writes the file anew with that text, and >> appends a line to the end. After an AI resolves a conflict for you, check not only that UU is gone but also that the files showing M in the first column are changes brought in by the merge.`,choice_feedback:{"UU booth.txt":`Did you think stage.txt, merged without conflict, does not appear in the status while the merge is stopped?`,"UU booth.txt\n M stage.txt":`Did you think the fireworks line of stage.txt, merged without conflict, enters only the working folder and is not staged?`,"UU booth.txt\nUU stage.txt":`Did you think that when a merge stops with a conflict, every file changed by the incoming branch is in conflict?`}},"git-conflict-17@v1":{title:`Settling a picnic venue across two branches`,prompt:`The picnic plan plan.txt was edited separately on main and on the rain branch. You want to finish the merge on main with the venue set to rain's gym, keeping all the other changes both branches made. Select all options where, after the work in the blank, the last line shows only five lines: day: Sun, meet: 9am, place: gym, lunch: kimbap, fee: 15000 won. Each option runs separately from the same starting state. The default branch of this repository is main.`,code:`# ~/picnic/  ← current directory
# └── plan.txt
# plan.txt contents:
#   day: Sat
#   meet: 9am
#   place: park
#   lunch: kimbap
#   fee: 10000 won
# Current directory is a git repository.
# Committed above files as "picnic plan"
git switch -c rain
printf 'day: Sat\\nmeet: 9am\\nplace: gym\\nlunch: kimbap\\nfee: 15000 won\\n' > plan.txt
git commit -am "rain plan"
git switch main
printf 'day: Sun\\nmeet: 9am\\nplace: campsite\\nlunch: kimbap\\nfee: 10000 won\\n' > plan.txt
git commit -am "change day"
____
cat plan.txt; git status --short`,choices:[`git merge --no-edit -X ours rain`,`git merge rain
git merge --abort
git merge --no-edit -X theirs rain`,`git merge rain
git checkout --theirs plan.txt
git add plan.txt
git commit -m "confirm plan"`,`git merge --no-edit -X theirs rain`,`git merge rain
printf 'day: Sun\\nmeet: 9am\\nplace: gym\\nlunch: kimbap\\nfee: 15000 won\\n' > plan.txt
git add plan.txt
git commit -m "confirm plan"`],hints:[`For each option, write down separately which branch's content the day, place and fee lines end up with when the merge finishes.`,`Recall how much of the file the -X option on merge and checkout --theirs after a conflict each set to one side, and which branch ours and theirs refer to.`],explanation:`main changed the day to Sun and the place to campsite, and rain changed the place to gym and the fee to 15000 won. The only hunk the two branches changed differently is the middle place line, so a plain merge wraps only the place line in conflict markers and stops with the day, changed only by main, and the fee, changed only by rain, already merged from their sides. git merge -X theirs rain picks rain's gym in advance only in that conflicting hunk, keeps both sides' edits in the other hunks and goes on to make the merge commit. Returning a stopped merge to its pre-merge state with git merge --abort and then running the same command gives the same result, and so does rewriting the file to the five target lines while stopped, then adding and committing. -X ours picks campsite from main, the current branch, in the conflicting hunk, and git checkout --theirs plan.txt replaces the whole file with rain's content, not just the conflicting hunk, so it is committed with main's day change back at Sat. printf '...' > file writes the file anew, splitting lines at each \\n, and A; B runs B after A. When an AI tells you to pick one side, first distinguish -X theirs, which picks only the conflicting hunks, from --theirs, which replaces the whole file.`,option_explanations:[`-X ours picks main's campsite in the conflicting place line; day Sun and fee 15000 won survive, but the place is campsite.`,`It aborts the stopped merge, then merges again with -X theirs, picking only the place as gym and keeping all other changes.`,`checkout --theirs replaces the whole file with rain's content, so it is committed with the day changed on main back at Sat.`,`-X theirs picks rain's gym only in the conflicting place line and merges day Sun and fee 15000 won as they are, finishing the merge.`,`It rewrites the stopped file with the five target lines and adds it, clearing UU, and commit finishes the merge with that content.`]},"git-diff-16@v1":{title:`A cafe dessert patch made before a waffle edit`,prompt:`Looking at the dessert menu dessert.txt from before waffle was added, an AI made add.diff to add scone. After that you appended waffle to the end of dessert.txt yourself, so it now has the contents in the comments. Run the commands below in order and choose the output of the last command.`,code:`# ~/cafe/  ← current directory
# ├── add.diff
# └── dessert.txt
# dessert.txt contents:
#   macaron
#   cookie
#   muffin
#   tart
#   waffle
# add.diff contents:
#   --- a/dessert.txt
#   +++ b/dessert.txt
#   @@ -2,3 +2,4 @@
#    cookie
#    muffin
#    tart
#   +scone
git apply add.diff
cat dessert.txt`,choices:[`macaron
cookie
muffin
tart
scone
waffle`,`macaron
cookie
muffin
tart
waffle`,`macaron
cookie
muffin
tart
waffle
scone`,`macaron
cookie
muffin
tart
scone`],answer:`macaron
cookie
muffin
tart
waffle`,hints:[`Look at which part of dessert.txt changed after add.diff was made, and how that part touches the hunk.`,`Recall the rule by which git apply uses the @@ line numbers and context lines to find where to apply, and the kind of hunk that rule treats specially.`],explanation:`add.diff was made from dessert.txt when it had four lines, before waffle was added. Its hunk puts +scone after the context lines cookie, muffin and tart, but there is no context line after the last + line. Such a hunk is a change that adds lines at the end of the file, so git apply tries to match it only at the very end of the current file. The last three lines of dessert.txt are now muffin, tart and waffle, which differ from the context lines, so git apply reports a patch does not apply error and leaves the file alone. So cat shows the original five lines unchanged (the error is output of the previous line and is not part of the last command's output). Even though the context lines appear consecutively in lines 2 to 4 of dessert.txt, a hunk with no trailing context is not inserted there; the + line is not simply attached to the end of the file either, and the file is not replaced wholesale with the diff's after-version. Applying at a shifted place where the content matches works for hunks that do not start at line 1 and have context lines after them. If an AI gave you a diff that adds lines at the end and you changed the end of the file in the meantime, get the diff again.`,choice_feedback:{"마카롱\n쿠키\n머핀\n타르트\n스콘\n와플":`Did you think git apply finds where the context lines cookie, muffin and tart appear in a row and inserts scone after them?`,"마카롱\n쿠키\n머핀\n타르트\n와플\n스콘":`Did you think a + line with no context after it is simply attached to the very end of the file?`,"마카롱\n쿠키\n머핀\n타르트\n스콘":`Did you think git apply replaces the whole file with its after-version from when the diff was made, so waffle disappears?`}},"git-commit-17@v1":{title:`Committing only a new bookstore parking guide`,prompt:`In the bookstore repository, you want to put only the newly created guide guide.txt into an "add guide" commit, leaving the edited books.txt uncommitted and unstaged. Select all commands that, placed in the blank, make the last line show only two lines: guide.txt, and books.txt with M in the second column. git show --name-only --format= HEAD shows only the names of the files the last commit changed.`,code:`# ~/bookshop/  ← current directory
# └── books.txt
# books.txt contents:
#   12 novels
# Current directory is a git repository.
# Committed above files as "book list"
echo "8 comics" >> books.txt
echo "1 hour of free parking" > guide.txt
____
git show --name-only --format= HEAD; git status --short`,choices:[`git add guide.txt && git commit -m "add guide"`,`git add guide.txt
git commit -m "add guide" guide.txt`,`git commit -m "add guide" guide.txt`,`git add .
git restore --staged books.txt
git commit -m "add guide"`,`git add .
git commit -m "add guide" guide.txt`],hints:[`For each option, write down at the moment commit runs whether Git tracks guide.txt and what is in the staging area.`,`Recall what gets committed when commit ends with a file name, and which files that name can refer to.`],explanation:`guide.txt is a new file that was never added, so Git does not track it. Only files already tracked can be named at the end, as in git commit -m "message" file, so a commit naming guide.txt without add stops with an error and makes no commit. So the last commit is still book list, showing books.txt, and guide.txt stays as ??. Staging guide.txt with add first starts tracking it, so a commit with or without the name holds only guide.txt and leaves books.txt unstaged. If git add . staged both, unstaging only books.txt with git restore --staged books.txt and then committing works. A commit naming guide.txt with both staged commits only guide.txt, but books.txt, staged along with it, stays in the staging area and gets M in the first column. echo "text" >> file appends a line to the end, > writes the file anew, A && B runs B only if A succeeded, and A; B runs B after A. If an AI tells you to commit a new file with git commit -m "message" file, check that the file was added first.`,option_explanations:[`add stages only guide.txt, then commit records only the staged guide.txt, leaving books.txt unstaged.`,`guide.txt, now tracked through add, is committed by name, so only guide.txt goes in and books.txt stays unstaged.`,`A commit naming the untracked guide.txt stops with an error, so the last commit is book list and guide.txt stays as ??.`,`After staging both, only books.txt is unstaged, so commit records only guide.txt and books.txt stays unstaged.`,`Only the named guide.txt is committed, and books.txt, staged along by add ., stays staged with M in the first column.`]},"git-undo-19@v1":{title:`Squashing two stationery shop commits`,prompt:`You want to combine the two latest commits of the stationery shop repository (highlighters in, price list) and record them again as one commit, "new term prep". Select all options that, placed in the blank, make the last line show only two lines: new term prep and stock ledger. Each option runs separately from the same starting state.`,code:`# ~/stationery/  ← current directory
# └── stock.txt
# stock.txt contents:
#   30 notebooks
# Current directory is a git repository.
# Committed above files as "stock ledger"
echo "12 highlighters" >> stock.txt
git commit -am "highlighters in"
echo "notebook 1500 won" > price.txt
git add price.txt
git commit -m "price list"
____
git log --format=%s; git status --short`,choices:[`git reset --soft HEAD~2
git commit -m "new term prep"`,`git reset --soft HEAD~1
git commit -m "new term prep"`,`git reset HEAD~2
git commit -am "new term prep"`,`git reset HEAD~2
git add .
git commit -m "new term prep"`,`git reset --hard HEAD~2
git commit -m "new term prep"`],hints:[`For each option, write down which commit the branch is on after the reset, and where and in what state the changes of the two commits remain: the staging area or the working folder.`,`Recall which commits HEAD~1 and HEAD~2 point to, where the three reset options leave changes, and which files commit -a includes.`],explanation:`HEAD~2 is the stock ledger commit, two commits back from HEAD. git reset --soft HEAD~2 moves the branch to stock ledger, cancelling both commits at once, and leaves the changes of both commits staged (price.txt, a new file in a commit, as A). So committing right away with commit -m puts both changes into one new term prep commit. reset HEAD~2 with no option also empties the staging area, returning the stock.txt change to unstaged and price.txt to untracked (??), so staging them again with git add . and committing gives the same result. Using only commit -am after the same reset makes -a include only the tracked stock.txt, leaving ?? price.txt. With HEAD~1, only price list is cancelled and highlighters in remains, and --hard overwrites the working folder with the stock ledger state too, leaving nothing to record, so no commit is made. echo "text" >> file appends a line to the end, > writes the file anew, and A; B runs B after A. If small commits pile up while working with an AI, combine them with reset --soft and commit again, but only before pushing to a server.`,option_explanations:[`--soft leaves the changes of both commits staged, so commit puts the stock.txt change and price.txt in one commit.`,`HEAD~1 cancels only the price list commit, so highlighters in stays under new term prep and the history has three lines.`,`A reset with no option makes price.txt untracked, so -a cannot include it and ?? price.txt remains at the end.`,`add . stages both changes left in the working folder again, so commit puts both changes in one commit.`,`--hard overwrites the working folder with the stock ledger state, leaving nothing to record; no commit, only stock ledger.`]},"git-branch-18@v1":{title:`Recording daffodils on a flower shop branch`,prompt:`In the flower shop repository, you committed tulips in on the spring branch, then returned to main and committed a closure notice. Now you want to add 3 bunches of daffodils to stock.txt as a "daffodils in" commit right after tulips in on the spring branch, leaving main at the closure notice. Choose three of the four lines and stack them in the order they should run. One line is not used. The default branch of this repository is main.`,code:`# ~/flower/  ← current directory
# ├── notice.txt
# └── stock.txt
# notice.txt contents:
#   open daily
# stock.txt contents:
#   10 bunches of roses
# Current directory is a git repository.
# Committed above files as "stock sheet"
git switch -c spring
echo "5 bunches of tulips" >> stock.txt
git commit -am "tulips in"
git switch main
echo "closed on Mondays" > notice.txt
git commit -am "closure notice"`,choices:[`echo "3 bunches of daffodils" >> stock.txt`,`git switch -c spring`,`git commit -am "daffodils in"`,`git switch spring`],hints:[`After each piece runs, write down the current branch and what stock.txt contains.`,`Recall the difference between moving to an existing branch and creating a new one, and when a branch switch is refused because of uncommitted changes.`],explanation:`spring was already created on line 10, so to go back to it you use git switch spring without -c. git switch -c spring is only for creating a new branch, so with an existing name it stops with the error fatal: a branch named 'spring' already exists and you stay on main. Also, the daffodil line must be written after moving to spring. stock.txt differs between main (10 bunches of roses) and spring (up to 5 bunches of tulips), so editing it on main first and then switching would overwrite that change; git switch is refused and you remain on main. In both cases, the following commit -am stacks daffodils in on main. So the order must be git switch spring, add the daffodil line, then commit -am, for spring's history to become daffodils in, tulips in, stock sheet while main stays at closure notice. echo "text" >> file appends a line to the end, > writes the file anew, and commit -am adds and commits changes to tracked files. If a branch switch an AI gave you fails with an error, check the current branch with git branch before committing.`},"git-remote-17@v1":{title:`Ignore rules for a recording studio folder`,prompt:`In the recording studio repository, you want Git to ignore the whole backup folder and the temporary file mixdown, while backup.md, which describes the backup rules, shows as a new file. Select all commands that, placed in the blank, make the last command show only two lines: ?? .gitignore and ?? backup.md. printf '...' > file writes the file anew, splitting lines at each \\n.`,code:`# ~/studio/  ← current directory
# └── setlist.txt
# Current directory is a git repository.
# Committed above files as "recording prep"
mkdir backup
echo "take 1" > backup/take1.txt
echo "backup rules" > backup.md
echo "temp mix" > mixdown
____
git status --short`,hints:[`For each option, hold each of the two .gitignore rules against the backup folder, backup.md and mixdown, and write down what it matches.`,`Recall what a trailing / in a rule does, what * in a rule does, and how much of the name must match.`],explanation:`A name written in .gitignore without / matches both a file and a folder of that name. So backup matches the backup folder and ignores it entirely, including take1.txt inside, and mixdown matches the file of the same name. backup/ with a trailing / matches only folders, so it works just as well for ignoring the backup folder, but attached to a file name, as in mixdown/, it does not match the file mixdown, so ?? mixdown remains. In both cases the whole name must match, so mix does not match mixdown, and backup.md matches neither backup nor backup/, so it shows as a new file. The * in backup* means any characters, so it matches backup.md too. .gitignore itself is an ordinary new file and shows as ??. mkdir folder creates a new folder, and echo "text" > file writes the file anew with that text. Remember that a name written without / in a .gitignore an AI made for you also ignores an entire folder of the same name.`,option_explanations:[`The backup folder is ignored, but mixdown/, ending in /, does not match the file mixdown, so ?? mixdown also appears.`,`* means any characters, so backup* also matches backup.md, leaving only ?? .gitignore in the status.`,`backup without / matches the whole folder and mixdown matches the full name, so only .gitignore and backup.md show as ??.`,`mix does not match mixdown, whose full name differs, so ?? mixdown appears along with .gitignore and backup.md.`,`backup/ matches the folder backup and mixdown without / matches the file of that name, so only .gitignore and backup.md show as ??.`]},"git-remote-18@v1":{title:`Sharing a book club reading list`,prompt:`After linking the book club repository to hub.git, which acts as the server, and pushing to it, you meant to push the newly committed Feb book with a plain git push and no names, as on line 13. The last command shows the commit messages in the member copy, but Feb book was missing. Choose the line that is wrong as written. The default branch of this repository is main.`,code:`# ~/
# └── bookclub/  ← current directory
#     └── books.txt
# bookclub/books.txt contents:
#   Jan: Starlight Garden
# Current directory is a git repository.
# Committed above files as "reading list"
git clone --bare . ~/hub.git
git remote add origin ~/hub.git
git push origin main
echo "Feb: Map of the Wind" >> books.txt
git commit -am "Feb book"
git push
git clone ~/hub.git ~/member
cd ~/member
git log --format=%s`,hints:[`Follow line by line how far the Feb book commit has gone: bookclub, hub.git or member.`,`Recall what remote add, push and commit each change or set up, and where a git push with no names finds out where to push.`],explanation:`git push origin main on line 10 pushed without -u, so the commit reaches the server, but your main is not set to track origin/main. So with default settings, a git push with no names, as on line 13, does not know where to push and stops with an error (The current branch main has no upstream branch), and the Feb book commit does not reach the server. member on line 14 copies the server's current history, so it receives only reading list. If line 10 becomes git push -u origin main, main is set to track origin/main, git push on line 13 sends Feb book to the server, and member's history becomes Feb book, reading list. git remote add registers hub.git as origin, so line 9 is right, and books.txt is a tracked file, so commit -am on line 12 does make the Feb book commit. Changing line 13 to git push origin main would also push it, but this item asks for the line that is wrong as written, given the plan to use plain git push. git clone --bare . ~/hub.git copies only the current repository's history to serve as the server, and cd changes the current location. If a git push an AI gave you fails with a no upstream branch error, push once with git push -u origin main the first time.`,choice_feedback:{9:`Did you think git remote add failed to register hub.git as origin, so none of the later pushes reached the server?`,12:`Did you think commit -am failed to commit the Feb line, leaving no new commit to push?`}},"git-stash-17@v1":{title:`What a juice bar stash pop leaves staged`,prompt:`Run the commands below in order and choose the output of the last command. git show --name-only --format= HEAD shows only the names of the files the last commit changed.`,code:`# ~/juicebar/  ← current directory
# ├── menu.txt
# └── recipe.txt
# Current directory is a git repository.
# Committed above files as "menu board"
echo "strawberry latte" >> menu.txt
echo "strawberry syrup 30g" > season.txt
git add menu.txt season.txt
echo "milk 200ml" >> recipe.txt
git stash
git stash pop
git commit -m "spring menu"
git show --name-only --format= HEAD`,hints:[`Right after the pop on line 11, write down for each of the three files whether it is staged or only in the working folder.`,`Recall what state an added change to a tracked file and a new file first staged with add each come back in when popped without --index.`],explanation:`On line 8, the change to menu.txt and the new file season.txt were added, and the change to recipe.txt was not. git stash stashes all three, but git stash pop without --index does not restore the staging area from before the stash. The changes to the tracked menu.txt and recipe.txt come back unstaged (M in the second column), and only the new file season.txt, first staged with add, comes back staged (A) so that it does not lose tracking. So git commit -m on line 12 holds only the staged season.txt, and the last line shows the single line season.txt. If you assume pop restores the added state too, you pick menu.txt as well; if you assume the new file also comes back as ?? and no commit is made, you pick the two files of the first commit; and if you assume pop stages everything it takes out, you pick all three files. To take changes out exactly as they were added, use git stash pop --index. echo "text" >> file appends a line to the end, and > writes the file anew. After stashing and popping as an AI instructed, check the first column again with git status --short before committing.`,choice_feedback:{"menu.txt\nseason.txt":`Did you think that even popping without --index brings the added menu.txt change back staged?`,"menu.txt\nrecipe.txt":`Did you think pop brings the added new file back as ?? too, leaving the staging area empty so no commit is made?`,"menu.txt\nrecipe.txt\nseason.txt":`Did you think pop stages every change it takes out, whether or not it was added?`}},"git-status-14@v1":{title:`A dispatch ticket deleted after staging`,prompt:`Choose the output of the last command. Each run starts fresh from the starting state shown.`,code:`# ~/dispatchdesk/  ← current directory
# └── ledger.txt
# ledger.txt contents:
#   batch=A qty=2
#   batch=B qty=4
#   batch=C qty=1
#   batch=D qty=3
#   batch=E qty=5
# Current directory is a git repository.
# Committed above files as "dispatch ledger"
printf 'truck=blue\\nstate=ready\\n' > ticket.txt
git add ticket.txt
echo "driver=night" >> ticket.txt
rm ticket.txt
git commit -m "keep temp ticket"
git show HEAD:ticket.txt`,choices:[`truck=blue
state=ready`,`truck=blue
state=ready
driver=night`,`keep temp ticket`,`fatal: path 'ticket.txt' does not exist in 'HEAD'`],answer:`truck=blue
state=ready`,hints:[`At the final moment, write down which files are in the commit, the staging area and the working folder.`,`Separate the working content just before the file was deleted from the content already staged, and check which moment the final lookup reads.`],explanation:`add staged two lines, truck=blue and state=ready. The driver line written afterwards and the deletion of the working file do not change that staged content. A plain commit records the new file with those two lines, so the two lines can be read from HEAD:ticket.txt even though the file is gone from the working folder. show with :file shows the stored file contents, not the commit message.`,choice_feedback:{"truck=blue\nstate=ready\ndriver=night":`Did you think edits to the working copy after add are reflected in the staging area automatically?`,"임시 문서 보관":`Did you think a HEAD:file lookup shows the commit message instead of the file contents?`,"fatal: path 'ticket.txt' does not exist in 'HEAD'":`Did you think deleting the working copy automatically drops the added new file from the commit too?`}},"git-history-16@v1":{title:`First-parent log after merging a recount`,prompt:`Choose the output of the last command. Each run starts fresh from the starting state shown.`,code:`# ~/countbook/  ← current directory
# ├── ledger.txt
# └── route.txt
# ledger.txt contents:
#   parcel=A qty=2
#   parcel=B qty=5
#   parcel=C qty=1
#   parcel=D qty=4
#   parcel=E qty=3
# route.txt contents:
#   truck=white
# Current directory is a git repository.
# Committed above files as "ledger base"
git switch -c count
echo "checked=yes" >> ledger.txt
git commit -am "recount"
git switch main
echo "truck=green" > route.txt
git commit -am "vehicle"
git switch count
git merge -m "sync ops" main
git log --first-parent --format=%s`,choices:[`sync ops
vehicle
ledger base`,`sync ops
recount
ledger base`,`recount
ledger base`,`sync ops
recount
vehicle
ledger base`],answer:`sync ops
recount
ledger base`,hints:[`Mark the branch where merge runs and the commit just before it.`,`Check in order which parent the log option follows and whether it also visits the merge commit itself.`],explanation:`The merge ran on count. The first parent of the merge commit is recount on count, and vehicle, brought in from main, is on the second-parent side. --first-parent follows sync ops, then recount, then ledger base, so vehicle is not listed. The merge commit itself is included.`,choice_feedback:{"운영 반영\n차량\n원장 기준":`Did you think the first parent is main's side regardless of the branch where merge ran?`,"검산\n원장 기준":`Did you think the merge commit itself is also left out of a first-parent log?`,"운영 반영\n검산\n차량\n원장 기준":`Did you think a first-parent log also lists every commit from the merged-in line?`}},"git-diff-17@v1":{title:`Re-saving a signed staged diff after commit`,prompt:`Choose the output of the last command. Each run starts fresh from the starting state shown.`,code:`# ~/approvaldesk/  ← current directory
# └── stock.txt
# stock.txt contents:
#   box=A qty=2
#   box=B qty=5
#   box=C qty=4
#   box=D qty=1
#   box=E qty=3
# Current directory is a git repository.
# Committed above files as "stock base"
echo "box=F qty=6" >> stock.txt
echo "box=G qty=7" >> stock.txt
git add stock.txt
git diff --staged > signed.diff
git commit -m "record stock"
echo "box=H qty=8" >> stock.txt
git diff --staged > signed.diff
grep -c "^+" signed.diff`,hints:[`For each of the two saves, check how the staging area differs from the last commit.`,`Track separately the extra edit in the working folder and the moment the saved file is overwritten.`],explanation:`After the commit, the staging area and HEAD are the same, so the second --staged output is empty. > overwrites signed.diff with the new content even when that output is empty, so the file becomes empty and grep -c gives 0. The H edit is only in the working folder, so it is not part of this comparison. Had the first diff been kept, it would have the +++ header and the two added lines, but the second save wipes them out.`,choice_feedback:{3:`Did you think > does not overwrite the existing saved file when the command output is empty?`,2:`Did you think --staged compares the last working edit, H?`,1:`Did you think diff prints at least the +++ header line even when nothing changed?`}},"git-conflict-18@v1":{title:`Conflict markers left in an agreed quota`,prompt:`Choose, in order, the outputs of the two lookups on the last line. Each run starts fresh from the starting state shown.`,code:`# ~/agreementdesk/  ← current directory
# └── quota.txt
# quota.txt contents:
#   site=west
#   truck=red
#   limit=4
#   shift=day
#   seal=open
# Current directory is a git repository.
# Committed above files as "work base"
git switch -c quota
printf 'site=west\\ntruck=red\\nlimit=6\\nshift=day\\nseal=open\\n' > quota.txt
git commit -am "proposed qty"
git switch main
printf 'site=west\\ntruck=red\\nlimit=2\\nshift=day\\nseal=open\\n' > quota.txt
git commit -am "site qty"
git merge quota
git add quota.txt
printf 'site=west\\ntruck=red\\nlimit=5\\nshift=day\\nseal=open\\n' > quota.txt
git commit -m "record agreement"
git show HEAD:quota.txt | grep -c "^<<<<<<<"; grep -c "^<<<<<<<" quota.txt`,hints:[`Write down the file contents in each storage place at the moment of add and at the moment of commit.`,`Distinguish where the files read by the last two lookups come from, and check whether markers remain in each source.`],explanation:`add ran while the conflict markers were present, so the markers were staged too. Editing the working file to the agreed content afterwards does not change the staging area, because add was not run again. A commit with only -m records the staging area, so one opening marker remains in the commit, and the working file has no markers: 1 and 0. add does not remove conflict markers for you.`,choice_feedback:{"0\n0":`Did you think a plain commit also automatically picks up the working file edited after add?`,"1\n1":`Did you think the conflict markers stay in the working file even after editing it to the agreed content?`,"0\n1":`Did you think the two lookups read the working file first and then the commit?`}},"git-status-15@v1":{title:`Closing intake with a missing file name`,prompt:`You want to put only audit=done in alpha into the close intake commit, leaving beta's change uncommitted. Select all command sets after which the last commit message is close intake and the status is  M beta.txt. missing.txt exists nowhere and has never been tracked. Each option runs from the same starting state.`,code:`# ~/intakedesk/  ← current directory
# ├── alpha.txt
# └── beta.txt
# alpha.txt contents:
#   task=A qty=2
#   task=B qty=3
#   task=C qty=1
#   task=D qty=4
#   task=E qty=5
# beta.txt contents:
#   desk=waiting
# Current directory is a git repository.
# Committed above files as "intake base"
echo "audit=done" >> alpha.txt
git add alpha.txt
echo "desk=ready" > beta.txt
____`,choices:[`git add beta.txt missing.txt; git commit -m "close intake"`,`git add missing.txt; git commit -m "close intake"`,`git add beta.txt && git add missing.txt && git commit -m "close intake"`,`git add beta.txt missing.txt && git commit -m "close intake"`,`git commit -m "close intake"`],hints:[`In each command set, mark where it fails and which files are staged up to that point.`,`Separate the conditions under which a semicolon and && run the next command, then compare the last commit and the remaining changes.`],explanation:`Only alpha is staged in advance. An add that includes a missing name does not stage beta either, and the commit after the semicolon runs regardless of the earlier failure and records only alpha. A commit after adding only the missing name, or committing right away, is the same. The && set that adds beta separately first skips the commit with beta staged too, and the && set that adds both names together skips the commit with alpha staged.`,option_explanations:[`add given beta and a missing name stages nothing new, and the following commit records only alpha.`,`add of the missing name fails, but the following commit records the alpha staged in advance.`,`After beta is staged, the next add fails, so commit does not run and beta stays staged.`,`add fails, so the commit is skipped and the last commit stays at intake base.`,`It records only the alpha staged in advance, and beta's working change stays.`]},"git-history-17@v1":{title:`One step back after merging a packing trial`,prompt:`Select all options where, after the work in the blank, the final lookup prints only the five rows of loads.txt in the starting state shown. No check row may appear. The default branch is main, and each option runs from the same starting state.`,code:`# ~/packingarchive/  ← current directory
# └── loads.txt
# loads.txt contents:
#   bay=A qty=2
#   bay=B qty=3
#   bay=C qty=5
#   bay=D qty=1
#   bay=E qty=4
# Current directory is a git repository.
# Committed above files as "packing base"
git switch -c trial
echo "check=first" >> loads.txt
git commit -am "first review"
echo "check=second" >> loads.txt
git commit -am "second review"
git switch main
____
git show HEAD~1:loads.txt`,hints:[`Draw separately the commit HEAD points to after each set.`,`Check in order the parent links made by a fast-forward and by a new merge commit, and which name a soft reset moves.`],explanation:`A default merge fast-forwards main to second review, so HEAD~1 is first review. A --no-ff merge makes a new merge commit whose first parent is packing base on main, so it shows the original five rows. One soft reset step after the fast-forward moves HEAD to first review, and the commit before that is the base. One soft reset step after the forced merge returns HEAD to the initial base, which has no previous commit, so the lookup fails. Merely moving to trial shows first review, the commit before second review.`,option_explanations:[`Before the fast-forwarded HEAD comes first review, so the check=first row appears too.`,`The first parent of the new merge commit is packing base on main, so only the five rows appear.`,`It looks up first review, one step before second review at the end of trial.`,`After the fast-forward, HEAD moves to first review, so it looks up packing base, the commit before it.`,`HEAD returns to the initial base, which has no previous commit, so the lookup fails with an error.`]},"git-history-18@v1":{title:`History of an order file since branching`,prompt:`You want to see, newest first, only the messages of commits that changed orders.txt after splitting off from the base. Select all commands whose final output is two lines: batch audit and add unit. Files and history stay unchanged, and each option runs from the same starting state.`,code:`# ~/quantityarchive/  ← current directory
# ├── orders.txt
# └── scan.txt
# orders.txt contents:
#   item=A qty=2
#   item=B qty=4
#   item=C qty=3
#   item=D qty=1
#   item=E qty=5
# scan.txt contents:
#   scan=waiting
# Current directory is a git repository.
# Committed above files as "qty base"
git branch parked
git switch -c review
echo "unit=case" >> orders.txt
git commit -am "add unit"
echo "scan=checked" > scan.txt
git commit -am "check scanner"
echo "audit=done" >> orders.txt
git commit -am "batch audit"
____`,hints:[`Write down separately the commits that the two ends of each range point to and the files each commit changed.`,`Mark the shared commits excluded by the range and the commits excluded by the file condition, each separately.`],explanation:`main and parked both point to qty base, and HEAD is the tip of review. Picking only the commits that changed orders.txt within the range that excludes that base gives batch audit and add unit. Without the file condition, check scanner also appears, and without the range, qty base, where orders.txt already existed, appears too. A file name after -- narrows the lookup to commits that changed that file.`,option_explanations:[`Of the review commits minus main's base, only add unit and batch audit, which changed orders, appear.`,`There is no file condition, so three messages appear: batch audit, check scanner and add unit.`,`parked points to the same base, so the range equals the one excluding main, leaving only the orders changes.`,`The current HEAD is the tip of review, so the two orders changes in the same range appear.`,`It also includes qty base, which first added orders, so three messages appear.`]},"git-diff-18@v1":{title:`A saved cargo diff after later edits`,prompt:`Select all commands that, after the blank, make the final output the single line +pallet=F qty=6. Each option runs from the same starting state. Default Git settings are used.`,code:`# ~/patcharchive/  ← current directory
# └── cargo.txt
# cargo.txt contents:
#   pallet=A qty=2
#   pallet=B qty=1
#   pallet=C qty=5
#   pallet=D qty=3
#   pallet=E qty=4
# Current directory is a git repository.
# Committed above files as "unload base"
echo "pallet=F qty=6" >> cargo.txt
git diff > saved.diff
echo "pallet=G qty=7" >> cargo.txt
____
grep "^+" saved.diff | grep -v "^+++"`,choices:[`git diff > saved.diff`,`git add cargo.txt`,`git commit -am "update unload"`,`git diff >> saved.diff`,`echo "pallet=H qty=8" >> cargo.txt`],hints:[`Lay out the diff file right after saving and the current working file like two separate sheets of paper, and follow them.`,`Check in order how > and >> save, what add and commit read, and the conditions of the two greps.`],explanation:`saved.diff holds the F addition saved first. Editing the original further, or running add or commit afterwards, does not make the ordinary file saved.diff recalculate itself. Saving the diff again with > changes it to F and G, and appending with >> puts the original F together with the new F and G. The two greps keep the + lines minus the +++ header.`,option_explanations:[`Overwrites saved.diff with the current additions, leaving two lines: +pallet=F qty=6 and +pallet=G qty=7.`,`Only cargo.txt is staged and saved.diff stays unchanged, leaving the single line +pallet=F qty=6.`,`Committing cargo.txt does not rewrite saved.diff, leaving the single line +pallet=F qty=6.`,`Appends the new +pallet=F qty=6 and +pallet=G qty=7 after the original line, giving three added lines.`,`Adding pallet=H to cargo.txt does not change saved.diff, leaving the single line +pallet=F qty=6.`]},"git-conflict-19@v1":{title:`Closing a merge with two approved files`,prompt:`Make the close agreement commit with quota as the added approved version with limit=7 and gate as gate=both. The limit=9 added in the working folder and the private note in memo must stay uncommitted. Select all command sets that meet these conditions. Each option runs from the same starting state.`,code:`# ~/pairapproval/  ← current directory
# ├── gate.txt
# ├── memo.txt
# └── quota.txt
# quota.txt contents:
#   area=west
#   team=blue
#   limit=4
#   shift=day
#   seal=open
# gate.txt contents:
#   gate=waiting
# memo.txt contents:
#   desk=open
# Current directory is a git repository.
# Committed above files as "agreement base"
git switch -c proposal
echo "limit=6" >> quota.txt
echo "gate=side" > gate.txt
git commit -am "proposal intake"
git switch main
echo "limit=2" >> quota.txt
echo "gate=local" > gate.txt
git commit -am "site intake"
git merge proposal
printf 'area=west\\nteam=blue\\nlimit=7\\nshift=day\\nseal=open\\n' > quota.txt
git add quota.txt
echo "limit=9" >> quota.txt
echo "gate=both" > gate.txt
echo "note=private" >> memo.txt
____`,choices:[`git add -A
git commit -m "close agreement"`,`git commit -am "close agreement"`,`git add gate.txt
git commit -m "close agreement"`,`git commit -m "close agreement"`,`git add gate.txt
git diff --staged --name-only
git commit -m "close agreement"`],hints:[`Make a table of each file's staged content, working content and any state not yet marked resolved.`,`Distinguish the state change needed before closing from commands that only list, and check the effect of commands that stage broadly.`],explanation:`limit=7 in quota is already staged. The limit=9 added to the working file afterwards and the private note in memo must not be staged. Add only gate to mark the remaining conflict resolved, then finish with a plain commit. Reading the staged list first does not change any content, so it gives the same result. -A or commit -am also stages the unapproved working edits, and a commit without adding gate is refused because of the remaining conflict.`,option_explanations:[`limit=9 in quota and the private note in memo are staged too, breaking the condition to keep the approved version.`,`The automatic add also records unapproved edits to tracked files, so limit=9 remains in quota.`,`It stages only gate and finishes the merge with quota's already staged limit=7, leaving both working edits.`,`gate is still UU, so the commit is refused and close agreement is not made.`,`The read-only list does not change the staging area, so it closes with the two approved files.`]},"git-status-16@v1":{title:`Staging loading forms by a name pattern`,prompt:`Choose the output of the last command. Each run starts fresh from the starting state shown.`,code:`# ~/loadingforms/  ← current directory
# ├── release.txt
# └── ops/
#     └── queue.txt
# release.txt contents:
#   lot=J qty=3
#   lot=K qty=6
#   lot=L qty=2
#   lot=M qty=4
#   lot=N qty=1
# ops/queue.txt contents:
#   lane=waiting
# Current directory is a git repository.
# Committed above files as "loading forms"
echo "audit=ready" >> release.txt
echo "lane=assigned" >> ops/queue.txt
echo "truck=yellow" > memo.txt
git add *.txt
git status --short`,hints:[`First write down the entries whose names match in the folder where the command runs.`,`Separate the list of file names the shell passes on, and which column each file sits in before and after add.`],explanation:`The shell picks memo.txt and release.txt, which match *.txt in the current folder, and passes them to git add. ops/queue.txt is a name inside a subfolder, so it is not in this set. The new memo gets A in the first column, the release change gets M in the first column, and the queue change gets M in the second column. Both new files and already tracked files are staged if their names match.`,choice_feedback:{"A  memo.txt\nM  ops/queue.txt\nM  release.txt":`Did you think *.txt also expands to txt file names in subfolders, so queue gets staged too?`,"A  memo.txt\n M ops/queue.txt\n M release.txt":`Did you think git add given expanded names stages only new files and leaves the change to the tracked release alone?`," M ops/queue.txt\nM  release.txt\n?? memo.txt":`Did you think git add stages only already tracked files, so memo stays a new file?`}},"git-commit-18@v1":{title:`Committing only the final cargo file by name`,prompt:`Choose the output of the last command. Each run starts fresh from the starting state shown.`,code:`# ~/cargoapproval/  ← current directory
# ├── cargo.txt
# └── memo.txt
# cargo.txt contents:
#   lot=A qty=3
#   lot=B qty=6
#   lot=C qty=2
#   lot=D qty=4
#   lot=E qty=1
# memo.txt contents:
#   desk=waiting
# Current directory is a git repository.
# Committed above files as "cargo draft"
echo "prepared=yes" >> cargo.txt
git add cargo.txt
echo "approved=yes" >> cargo.txt
echo "desk=review" >> memo.txt
git add memo.txt
git commit -m "approve shipping" cargo.txt
git show HEAD:cargo.txt; git status --short`,hints:[`Distinguish a commit given a file name from one run without a name.`,`Check separately which moment's content of the named file is recorded, and whether other files stay staged.`],explanation:`A commit given a file name records the current working content of cargo, so the approved line written after add goes in too. memo, already staged, is left out of this commit and stays staged, with M in the first column. Distinguish this from a plain commit, which records everything staged. git show HEAD:file reads the recorded content, and the status shows the changes left afterwards.`,choice_feedback:{"lot=A qty=3\nlot=B qty=6\nlot=C qty=2\nlot=D qty=4\nlot=E qty=1\nprepared=yes\n M cargo.txt\nM  memo.txt":`Did you think a commit given a file name also records only that file's content as of its add?`,"lot=A qty=3\nlot=B qty=6\nlot=C qty=2\nlot=D qty=4\nlot=E qty=1\nprepared=yes\napproved=yes\n M memo.txt":`Did you think committing one file automatically unstages the other files?`,"lot=A qty=3\nlot=B qty=6\nlot=C qty=2\nlot=D qty=4\nlot=E qty=1\nprepared=yes\napproved=yes":`Did you think a commit given a file name records that file as it is now together with every other staged file?`}},"git-commit-19@v1":{title:`Folding a midway scan into the last commit`,prompt:`You want to fold scan=first into the existing commit and leave scan=late as an uncommitted change. There must be one commit, with its message unchanged. Select all commands for the blank that meet this goal. Each option runs from the same starting state.`,code:`# ~/middleapproval/  ← current directory
# └── cargo.txt
# cargo.txt contents:
#   lot=A qty=3
#   lot=B qty=6
#   lot=C qty=2
#   lot=D qty=4
#   lot=E qty=1
# Current directory is a git repository.
# Committed above files as "site qty base"
echo "scan=first" >> cargo.txt
git add cargo.txt
echo "scan=late" >> cargo.txt
____
git log --format=%s; git show HEAD:cargo.txt; git status --short`,choices:[`git commit --amend -am "site qty base"`,`git commit -m "site qty base"`,`git restore --staged cargo.txt
git commit --amend --no-edit`,`git commit --amend --no-edit`,`git commit --amend -m "site qty base"`],hints:[`Check separately whether the number of commits grows and which moment's content goes into the commit.`,`See whether any option mixes the staged scan with the working edit made after it.`],explanation:`amend replaces the last commit with one that also includes the staged content. So it folds in only scan=first and leaves scan=late as a working change, and the two forms that keep the message meet the goal. Adding -a also includes the line written later, and a plain commit makes one more commit even with the same message. Unstaging first means even the midway version is not folded in.`,option_explanations:[`The later scan=late is recorded too, so no working change remains.`,`There are two commits, so the same message appears twice.`,`The midway version is unstaged too, so the commit holds only the five original rows.`,`It keeps the message and the commit count, folding in only the midway version and leaving the later edit.`,`Even with the same message given explicitly, it becomes one commit with only the midway version folded in.`]},"git-branch-19@v1":{title:`Two --no-ff merge requests for a pilot branch`,prompt:`Choose the output of the last command. Each run starts fresh from the starting state shown.`,code:`# ~/repeatmerge/  ← current directory
# └── cargo.txt
# cargo.txt contents:
#   lot=A qty=3
#   lot=B qty=6
#   lot=C qty=2
#   lot=D qty=4
#   lot=E qty=1
# Current directory is a git repository.
# Committed above files as "run qty base"
git switch -c pilot
echo "check=pilot" >> cargo.txt
git commit -am "trial run"
git switch main
git merge --no-ff -m "apply vehicle plan" pilot
git merge --no-ff -m "reapply" pilot
git log --first-parent --format=%s`,choices:[`reapply
apply vehicle plan
run qty base`,`apply vehicle plan
trial run
run qty base`,`apply vehicle plan
run qty base`,`trial run
run qty base`],answer:`apply vehicle plan
run qty base`,hints:[`Check whether pilot has any commit not yet brought in at the time of the second request.`,`Separate the condition under which a new commit is made from the parent the final log follows.`],explanation:`The first merge, with --no-ff, makes a merge commit joining main's base and pilot. At the second request there is no new commit to bring from pilot, so no more commits are made. Even --no-ff does not create a new change for a line that is already merged. The first-parent log goes from main's current merge commit down to the base, so trial run on pilot is not listed separately.`,choice_feedback:{"재반영\n차량 계획 반영\n운행 수량 기준":`Did you think --no-ff makes a merge commit every time, even with nothing new to bring in?`,"차량 계획 반영\n시험 운행\n운행 수량 기준":`Did you think the first-parent log also visits the merged-in line before the parent and lists every commit?`,"시험 운행\n운행 수량 기준":`Did you think the first merge also ends as a plain fast-forward regardless of --no-ff?`}},"git-branch-20@v1":{title:`Merging a pilot shipment while keeping a desk memo`,prompt:`You need to merge the pilot shipment from pilot into main while leaving the desk edit in memo.txt uncommitted. Select all options where, after the blank, the final output is two lines: pilot shipment and  M memo.txt. Each option runs from the same starting state.`,code:`# ~/pendingmerge/  ← current directory
# ├── cargo.txt
# └── memo.txt
# cargo.txt contents:
#   lot=A qty=3
#   lot=B qty=6
#   lot=C qty=2
#   lot=D qty=4
#   lot=E qty=1
# memo.txt contents:
#   desk=ready
# Current directory is a git repository.
# Committed above files as "shipping qty base"
git switch -c pilot
echo "audit=done" >> cargo.txt
git commit -am "pilot shipment"
git switch main
echo "desk=waiting" >> memo.txt
____
git merge pilot
git log -1 --format=%s; git status --short`,hints:[`Separate the file the merge will change from the file holding the desk memo.`,`Compare the working folder at the end of the blank and check whether there is any change the merge would overwrite.`],explanation:`The merge changes cargo but does not touch memo, so it can proceed when the only working change is in memo. That covers only looking something up, or discarding the edit written to cargo with restore. If another edit is left in cargo, the merge could overwrite it, whether or not it was added, so the merge stops. Restoring memo lets the merge go through, but the memo that had to be kept is lost.`,option_explanations:[`It only looks things up, so cargo is clean and the merge goes through with only the memo change kept.`,`cargo, which the merge will change, has a different uncommitted edit, so you stay on main.`,`Even with cargo added, its different content remains, so the merge is refused.`,`The temporary edit to cargo is discarded, so the merge can go through and the memo change stays.`,`The merge goes through, but the memo change that had to be kept is lost too.`]},"git-stash-18@v1":{title:`Restoring a staged sort plan with apply --index`,prompt:`Choose the output of the last command. Each run starts fresh from the starting state shown.`,code:`# ~/restorecheckpoint/  ← current directory
# └── cargo.txt
# cargo.txt contents:
#   lot=A qty=3
#   lot=B qty=6
#   lot=C qty=2
#   lot=D qty=4
#   lot=E qty=1
# Current directory is a git repository.
# Committed above files as "sort qty base"
echo "scan=packed" >> cargo.txt
git add cargo.txt
echo "scan=review" >> cargo.txt
git stash push -m "sort plan"
git stash apply --index
git commit -m "approve sort plan"
git show HEAD:cargo.txt; git status --short; git stash list`,choices:[`lot=A qty=3
lot=B qty=6
lot=C qty=2
lot=D qty=4
lot=E qty=1
scan=packed
scan=review
stash@{0}: On main: sort plan`,`lot=A qty=3
lot=B qty=6
lot=C qty=2
lot=D qty=4
lot=E qty=1
scan=packed
 M cargo.txt`,`lot=A qty=3
lot=B qty=6
lot=C qty=2
lot=D qty=4
lot=E qty=1
 M cargo.txt
stash@{0}: On main: sort plan`,`lot=A qty=3
lot=B qty=6
lot=C qty=2
lot=D qty=4
lot=E qty=1
scan=packed
 M cargo.txt
stash@{0}: On main: sort plan`],answer:`lot=A qty=3
lot=B qty=6
lot=C qty=2
lot=D qty=4
lot=E qty=1
scan=packed
 M cargo.txt
stash@{0}: On main: sort plan`,hints:[`Write down which line the staging area and the working file each reached just before the stash.`,`Check separately what the restore option targets and whether the entry stays in the stash list after apply.`],explanation:`apply --index restores the staging area and the working changes from stash time separately. So only up to scan=packed comes back staged and is committed, and scan=review, written later, stays as a working change with M in the second column. apply does not delete the entry, so sort plan is still in the list. Unlike pop, it keeps the stash entry, and it also differs from taking changes out without --index.`,choice_feedback:{"lot=A qty=3\nlot=B qty=6\nlot=C qty=2\nlot=D qty=4\nlot=E qty=1\nscan=packed\nscan=review\nstash@{0}: On main: 분류안":`Did you think --index adds the whole latest content of the restored working file, so the later edit is committed too?`,"lot=A qty=3\nlot=B qty=6\nlot=C qty=2\nlot=D qty=4\nlot=E qty=1\nscan=packed\n M cargo.txt":`Did you think apply also deletes the entry it took out from the list, like pop?`,"lot=A qty=3\nlot=B qty=6\nlot=C qty=2\nlot=D qty=4\nlot=E qty=1\n M cargo.txt\nstash@{0}: On main: 분류안":`Did you think the staging area comes back empty even with --index, so no commit is made?`}},"git-stash-19@v1":{title:`Settling a conflicting stashed shipping plan`,prompt:`You want to adopt the five rows of the stashed lot=A route=canal side, commit them as route agreement, and also get rid of the leftover stash entry. Select all options whose final output leaves only those five rows and route agreement. Each option runs from the same starting state.`,code:`# ~/stashagreement/  ← current directory
# └── plan.txt
# plan.txt contents:
#   lot=A route=base
#   lot=B qty=6
#   lot=C qty=2
#   lot=D qty=4
#   lot=E qty=1
# Current directory is a git repository.
# Committed above files as "route assignment base"
printf 'lot=A route=canal\\nlot=B qty=6\\nlot=C qty=2\\nlot=D qty=4\\nlot=E qty=1\\n' > plan.txt
git stash push -m "route review"
printf 'lot=A route=hill\\nlot=B qty=6\\nlot=C qty=2\\nlot=D qty=4\\nlot=E qty=1\\n' > plan.txt
git commit -am "site route"
git stash pop
____
git status --short; cat plan.txt; git stash list; git log -1 --format=%s`,choices:[`git checkout --theirs plan.txt
git add plan.txt
git commit -m "route agreement"`,`git checkout --theirs plan.txt
git add plan.txt
git commit -m "route agreement"
git stash drop`,`printf 'lot=A route=canal\\nlot=B qty=6\\nlot=C qty=2\\nlot=D qty=4\\nlot=E qty=1\\n' > plan.txt
git add plan.txt
git commit -m "route agreement"
git stash drop`,`git stash drop
git add plan.txt
git commit -m "route agreement"`,`printf 'lot=A route=canal\\nlot=B qty=6\\nlot=C qty=2\\nlot=D qty=4\\nlot=E qty=1\\n' > plan.txt
git commit -am "route agreement"
git stash drop`],hints:[`Check separately whether the conflicted file is resolved and whether the stash entry still exists.`,`Separate the step of putting the content you want in the file and recording it from the step of deleting the entry from the list.`],explanation:`When pop conflicts, the file shows both contents and the stash entry stays too. Here you resolve it by choosing the stashed canal route or rewriting those five rows, then add and commit, and delete the leftover entry separately with drop. Editing the tracked file directly and recording it with commit -am also works. Making only the resolution commit does not remove the stash entry, and drop alone does not resolve the markers or content of the conflicted file.`,option_explanations:[`The file is resolved, but the route review entry stays in the list.`,`It resolves by choosing the stashed side and also deletes the leftover stash entry.`,`It writes the five rows you want, records them and deletes the entry as well.`,`It only deletes the entry and records the file with the conflict markers still in it.`,`It records the resolved tracked file with -am and deletes the entry.`]},"git-history-19@v1":{title:`Both histories after amending a message`,prompt:`Choose the output of the last command. Each run starts fresh from the starting state shown.`,code:`# ~/amendrange/  ← current directory
# └── cargo.txt
# cargo.txt contents:
#   lot=A qty=3
#   lot=B qty=6
#   lot=C qty=2
#   lot=D qty=4
#   lot=E qty=1
# Current directory is a git repository.
# Committed above files as "qty intake base"
echo "audit=first" >> cargo.txt
git commit -am "check intake"
git switch -c parked
git switch main
git commit --amend -m "approve intake"
git log --format=%s parked..HEAD; git log --format=%s HEAD..parked`,choices:[`(no output)`,`approve intake
check intake`,`check intake
approve intake`,`approve intake`],answer:`approve intake
check intake`,hints:[`Draw separately how the commits each name points to are linked, before and after amend.`,`Check the direction of a two-dot range: which side a commit must be on and which side it must be missing from.`],explanation:`amend replaces the last commit with a new one, while parked keeps pointing to check intake from before the replacement. The current line and parked each have one last commit the other lacks. So parked..HEAD is approve intake, and the opposite range is check intake. Identical file contents do not mean they are the same commit, and the new commit is not stacked on top of the old last commit as with a plain commit.`,choice_feedback:{"(출력 없음)":`Did you think amend fixes the existing commit in place, so parked points to the same commit too?`,"접수 점검\n접수 승인":`Did you think A..B shows the commits in A but not in B?`,"접수 승인":`Did you think amend stacks the new commit after the old one, leaving parked as an ancestor of the current history?`}},"git-diff-19@v1":{title:`Comparing HEAD directly with a working cargo file`,prompt:`You want to check only the names of files that differ when the whole files recorded in HEAD are compared directly with the current working folder. Select all commands that finally print only one line: ticket.txt. They only look things up, and each option runs from the same starting state.`,code:`# ~/netcomparison/  ← current directory
# ├── cargo.txt
# └── ticket.txt
# cargo.txt contents:
#   lot=A qty=3
#   lot=B qty=6
#   lot=C qty=2
#   lot=D qty=4
#   lot=E qty=1
# ticket.txt contents:
#   seal=waiting
# Current directory is a git repository.
# Committed above files as "compare qty base"
echo "audit=next" >> cargo.txt
git add cargo.txt
git show HEAD:cargo.txt > cargo.txt
echo "seal=checked" >> ticket.txt
____`,hints:[`Write each file's HEAD, staged and working contents in three columns.`,`Distinguish combining the file lists of two differences from comparing the working copy directly with HEAD.`],explanation:`cargo has audit=next only in the staging area, and its working copy equals the five rows in HEAD. So comparing the working folder directly with HEAD cancels out the cargo difference and leaves only ticket. Changing the option order of git diff HEAD makes the same comparison. A plain diff shows both files, the staged diff shows only cargo, and show, which looks at the last commit itself, shows the two files first recorded.`,option_explanations:[`Both cargo and ticket, which differ between the staging area and the working copy, appear.`,`It shows the cargo change that exists only in the staging area.`,`cargo equals HEAD and only ticket differs, so only the target name appears.`,`The two names recorded by the first commit, cargo and ticket, appear.`,`Even with a different option order, it is a direct comparison of HEAD and the working copy.`]},"git-remote-19@v1":{title:`Pushing a dispatch approval with review pending`,prompt:`You want to push the approve dispatch commit to the server and leave review=pending as an uncommitted change. Select all commands after which the final status is two lines: ## main...origin/main and  M cargo.txt. Each option runs from the same starting state.`,code:`# ~/
# └── pendingpublish/  ← current directory
#     └── cargo.txt
# pendingpublish/cargo.txt contents:
#   lot=A qty=3
#   lot=B qty=6
#   lot=C qty=2
#   lot=D qty=4
#   lot=E qty=1
# Current directory is a git repository.
# Committed above files as "shared qty base"
git clone --bare . ~/dispatchhub.git
git remote add origin ~/dispatchhub.git
git push -u origin main
echo "check=approved" >> cargo.txt
git commit -am "approve dispatch"
echo "review=pending" >> cargo.txt
____
git status -sb`,choices:[`git push`,`git fetch`,`git push origin main`,`git pull --rebase`,`git commit -am "unconfirmed draft"
git push`],hints:[`First check whether what travels to and from the server is commits or working files.`,`Track separately when the name that remembers the server changes and the state of the not-yet-recorded review edit.`],explanation:`push sends only the already made approve dispatch commit to the server, and review=pending, not yet committed, stays as a working change. Once the push is accepted, origin/main is updated too and the ahead mark disappears. fetch only receives from the server, and pull --rebase with uncommitted changes does not start. Bundling the review edit with commit -am and pushing leaves no working change, which misses the goal.`,option_explanations:[`It pushes only the confirmed commit, so ahead disappears and the unconfirmed edit stays.`,`Nothing is pushed to the server, so the ahead mark for one local commit remains.`,`Naming the server and branch still pushes the same commit and leaves the review edit.`,`It does not start because of the uncommitted edit, and the ahead mark stays as it is.`,`It puts the review edit in a new commit too and pushes it, so the working change that had to stay is gone.`]},"git-status-17@v1":{title:`Re-staging a board file restored from HEAD`,prompt:`Choose, in order, the output shown by the lookups on the last line. Each run starts fresh from the starting state shown.`,code:`# ~/restagedesk/  ← current directory
# └── board.txt
# board.txt contents:
#   unit=crate
#   lane=coast
#   crew=day
#   count=2
#   seal=open
# Current directory is a git repository.
# Committed above files as "dispatch base"
echo "audit=trial" >> board.txt
git add board.txt
git show HEAD:board.txt > board.txt
git add board.txt
git status --short; git ls-files`,choices:[`board.txt`,`MM board.txt
board.txt`,`M  board.txt
board.txt`,`(no output)`],answer:`board.txt`,hints:[`Write down separately what is staged right after each add.`,`Compare the three copies after the second add, and distinguish the range of files each of the two lookups picks.`],explanation:`The first add stages audit=trial, but git show HEAD:board.txt > board.txt rewrites the working file with the existing commit's content. The next add stages that content again, so HEAD, the staging area and the working file become the same. status shows no changed files, and board.txt, already tracked, appears in ls-files as before. > is a helper notation that writes the lookup output over the working file.`,choice_feedback:{"MM board.txt\nboard.txt":`Did you think that once the working file equals HEAD, the next add is ignored and the first staged content stays?`,"M  board.txt\nboard.txt":`Did you think an added file keeps showing M in the first column until the commit, regardless of a content comparison?`,"(출력 없음)":`Did you think ls-files also shows only changed files, so nothing prints once the content is back to the original?`}},"git-commit-20@v1":{title:`What commit -am takes from a work desk`,prompt:`Choose, in order, the output shown by the lookups on the last line. Each run starts fresh from the starting state shown.`,code:`# ~/trackeddesk/  ← current directory
# ├── invoice.txt
# └── schedule.txt
# invoice.txt contents:
#   bill=pending
# schedule.txt contents:
#   slot=morning
# Current directory is a git repository.
# Committed above files as "work draft"
echo "bill=checked" >> invoice.txt
git add invoice.txt
echo "slot=afternoon" >> schedule.txt
echo "permit=ready" > permit.txt
git add permit.txt
echo "memo=local" > scratch.tmp
git commit -am "close work"
git show --name-only --format= HEAD; git status --short`,hints:[`Check separately when each file was created and when it was first added.`,`Distinguish the tracked files -a handles from files that were never added.`],explanation:`permit.txt is a new file, but it was already added, so it is tracked. -a also includes the changes to the existing invoice.txt and schedule.txt, and commits permit.txt, which was already staged, along with them. Only scratch.tmp, never added, stays untracked. --name-only --format= on show shows only the names of the files the last commit changed.`,choice_feedback:{"invoice.txt\npermit.txt\n M schedule.txt\n?? scratch.tmp":`Did you think -am also commits only the files currently staged, so the schedule change is left out?`,"invoice.txt\nschedule.txt\nA  permit.txt\n?? scratch.tmp":`Did you think -a handles only files that existed since the first commit, so the just-added permit is left out?`,"invoice.txt\npermit.txt\nschedule.txt\nscratch.tmp":`Did you think -a is the same as add -A, so the never-added scratch.tmp is included too?`}},"git-branch-21@v1":{title:`Packing branch history after a fast-forward`,prompt:`Choose, in order, the output shown by the lookups on the last line. Each run starts fresh from the starting state shown.`,code:`# ~/packingdesk/  ← current directory
# └── plan.txt
# plan.txt contents:
#   unit=crate
#   lane=coast
#   crew=day
#   count=2
#   seal=open
# Current directory is a git repository.
# Committed above files as "packing base"
git switch -c packing
echo "audit=packed" >> plan.txt
git commit -am "packing check"
git switch main
git merge packing
echo "seal=closed" >> plan.txt
git commit -am "add seal"
git switch packing
git log --format=%s`,choices:[`add seal
packing check
packing base`,`packing base`,`packing check
packing base`,`packing base
packing check`],answer:`packing check
packing base`,hints:[`Mark where each branch name points right after the merge and right after the next commit.`,`A commit moves only the current branch name forward, and log follows the past from that name.`],explanation:`The first merge moves main forward to the packing check commit on packing. The add seal commit made on main after that moves only main, and packing stays at packing check. Back on packing, log shows packing check and its parent, packing base, newest first. Pointing to the same commit once does not make two branches keep moving together.`,choice_feedback:{"봉인 추가\n포장 점검\n포장 기준":`Did you think a branch that became equal through a fast-forward also follows later commits?`,"포장 기준":`Did you think the commit merged into main leaves packing, which goes back to the branching point?`,"포장 기준\n포장 점검":`Did you think log shows the current branch's history oldest first?`}},"git-remote-20@v1":{title:`What a clone of a handoff desk receives`,prompt:`Choose, in order, the output shown by the lookups on the last line. Each run starts fresh from the starting state shown.`,code:`# ~/clonedesk/  ← current directory
# └── dispatch.txt
# dispatch.txt contents:
#   load=waiting
# Current directory is a git repository.
# Committed above files as "handoff base"
echo "check=ok" >> dispatch.txt
git add dispatch.txt
echo "seal=closed" >> dispatch.txt
echo "label=blue" > label.txt
git add label.txt
git clone . ../handoff
cd ../handoff
cat dispatch.txt; git ls-files`,hints:[`Separate the commit history from the two uncommitted copies in the original.`,`Check which commit the copy's HEAD is made from, and which files were only added so far.`],explanation:`clone makes the copy from the committed history. The check line and label.txt staged in the original, and the seal line added to the working file afterwards, are all still uncommitted. The copy has only the single dispatch.txt line from handoff base, and its tracked list is just dispatch.txt. cd ../handoff moves to the copy folder under the same home.`,choice_feedback:{"load=waiting\ncheck=ok\nseal=closed\ndispatch.txt\nlabel.txt":`Did you think clone carries over the latest content of the original working folder and the added files as they are?`,"load=waiting\ncheck=ok\ndispatch.txt\nlabel.txt":`Did you think clone starts from the current staged content instead of a commit?`,"load=waiting\ncheck=ok\nseal=closed\ndispatch.txt":`Did you think clone picks only committed file names but takes their content from the latest text in the original working file?`}},"git-status-18@v1":{title:`Separating an approved plan from a private note`,prompt:`You want to record plan only up to audit=approved as the confirm dispatch commit, keeping audit=later and the private note uncommitted. Select all command sets that meet these conditions. Each option runs from the same starting state.`,code:`# ~/approvaldesk/  ← current directory
# └── plan.txt
# plan.txt contents:
#   unit=crate
#   lane=coast
#   crew=day
#   count=2
#   seal=open
# Current directory is a git repository.
# Committed above files as "dispatch base"
echo "audit=approved" >> plan.txt
git add plan.txt
echo "audit=later" >> plan.txt
echo "note=private" > scratch.txt
git add scratch.txt
____`,choices:[`git restore --staged scratch.txt
git commit -m "confirm dispatch"`,`git add plan.txt
git restore --staged scratch.txt
git commit -m "confirm dispatch"`,`git commit -m "confirm dispatch"`,`git restore scratch.txt
git commit -m "confirm dispatch"`,`git diff --staged --name-only
git restore --staged scratch.txt
git commit -m "confirm dispatch"`],hints:[`Check not only what you newly stage but also what is already staged.`,`Distinguish unstaging a file from discarding working content, and also see whether each lookup changes the state.`],explanation:`The private note is already added, so adding plan again does not exclude it. Unstaging only scratch and then committing records just the approved version of plan. Not adding plan again keeps audit=later at the end of the working file uncommitted. The diff lookup does not change the staging area. The content of the scratch file stays as it is too.`,option_explanations:[`It unstages only scratch, keeping the file, and commits the approved version of plan.`,`It stages plan again, committing audit=later as well.`,`The already staged scratch is committed too, so the private note goes into the history.`,`scratch stays staged, so the private note is committed too.`,`The comparison lookup does not change the state, so the approved version is recorded with only scratch excluded.`]},"git-conflict-20@v1":{title:`Finishing a merge whose short status is empty`,prompt:`You want to keep the five quantity rows from the current side, make the agree on inspection merge commit, and also link proposal's history. Select all options that meet these conditions. Each option runs from the same starting state.`,code:`# ~/quietmerge/  ← current directory
# └── manifest.txt
# manifest.txt contents:
#   unit=crate
#   lane=coast
#   crew=day
#   count=2
#   seal=open
# Current directory is a git repository.
# Committed above files as "load base"
git switch -c proposal
printf 'unit=crate\\nlane=coast\\ncrew=day\\ncount=7\\nseal=open\\n' > manifest.txt
git commit -am "propose qty"
git switch main
printf 'unit=crate\\nlane=coast\\ncrew=day\\ncount=4\\nseal=open\\n' > manifest.txt
git commit -am "confirm qty"
git merge proposal
git checkout --ours manifest.txt
git add manifest.txt
____`,choices:[`git merge --abort`,`git commit -m "agree on inspection"`,`git commit -am "agree on inspection"`,`git reset --hard HEAD`,`git add manifest.txt`],hints:[`Think separately about differences in file content and the state of the merge in progress.`,`First check why the short status is empty, then track whether each command finishes or cancels the merge in progress.`],explanation:`After the current side's content is chosen and added, the working content equals HEAD, so the short status is empty, but the merge is still in progress. Only finishing with commit creates the agree on inspection merge commit and links proposal's history. --abort or reset --hard HEAD gets rid of the merge, and repeating add alone creates no new commit.`,option_explanations:[`The merge is cancelled, so the latest message is confirm qty and proposal's history is not linked.`,`Even with no file difference, it finishes the merge in progress with the agree on inspection commit.`,`Even though the tracked file matches the current content, it finishes the merge in progress with a commit.`,`The current file is kept, but the merge is cancelled, so there is no agree on inspection commit.`,`It only repeats marking resolved, so the latest commit stays at confirm qty.`]},"git-stash-20@v1":{title:`Taking out the earliest of three stashed reviews`,prompt:`You want to bring back only review=first from the first review into the working file as an unstaged change, and remove that entry from the stash list. The latest and middle reviews must stay in the list without being taken out. Select all options that meet these conditions. Each option runs from the same starting state.`,code:`# ~/numberedstash/  ← current directory
# └── cargo.txt
# cargo.txt contents:
#   unit=crate
#   lane=coast
#   crew=day
#   count=2
#   seal=open
# Current directory is a git repository.
# Committed above files as "release base"
echo "review=first" >> cargo.txt
git add cargo.txt
git stash push -m "first review"
echo "review=middle" >> cargo.txt
git stash push -m "middle review"
echo "review=latest" >> cargo.txt
git stash push -m "latest review"
____`,hints:[`Match stash time and list numbers in reverse order.`,`Check separately the content of the chosen entry, whether it stays in the list, and whether the staging area is restored.`],explanation:`In the list, 0 is latest review, 1 is middle review and 2 is first review. Popping 2, or applying it and then dropping the same 2, brings back only the content of first review and leaves the other two entries. Plain pop and apply restore tracked files unstaged. With --index, the staging area from the original stash time is restored too, which misses the goal.`,option_explanations:[`It takes out latest review, so review=latest comes back to the working file.`,`It deletes only the first review entry, and the working file stays at the five base rows.`,`It takes out first review, number 2, unstaged, and deletes only that entry from the list.`,`It restores first review unstaged, then deletes only that stash entry, leaving the other two.`,`The content and list are right, but the staging area is restored too, so M appears in the first column.`]},"git-undo-20@v1":{title:`Reverting an older quantity change only`,prompt:`You want to leave a new commit that undoes only the change from adjust qty. The existing three commits and the later-registered gate.txt must stay, and the memo edit must be kept uncommitted. Select all options that meet these conditions. Each option runs from the same starting state.`,code:`# ~/olderundo/  ← current directory
# ├── quota.txt
# └── memo.txt
# quota.txt contents:
#   unit=crate
#   lane=coast
#   crew=day
#   count=2
#   seal=open
# memo.txt contents:
#   desk=open
# Current directory is a git repository.
# Committed above files as "work base"
printf 'unit=crate\\nlane=coast\\ncrew=day\\ncount=6\\nseal=open\\n' > quota.txt
git commit -am "adjust qty"
echo "gate=ready" > gate.txt
git add gate.txt
git commit -m "add checklist"
echo "memo=working" >> memo.txt
____`,hints:[`Go back one step at a time from the current commit and match each message with its file change.`,`Separate what to undo from how the record is kept, and also check that unrelated working edits are preserved.`],explanation:`The current HEAD is add checklist, HEAD~1 is adjust qty and HEAD~2 is work base. Reverting HEAD~1 creates a new commit that applies only that quantity change in reverse. The later checklist and the unrelated uncommitted memo edit are kept. restore changes only the working file, and reset erases commits and moves to another point.`,option_explanations:[`It cancels the checklist commit and also discards the memo edit, while the quantity change stays.`,`It reverts add checklist, removing gate.txt, and keeps the changed quantity.`,`Only the working copy of the quantity comes back, and no undo commit is made.`,`It adds a new commit undoing only adjust qty and keeps the checklist and the memo edit.`,`It tries to revert work base, so it cannot undo the target commit and stops.`]},"git-diff-20@v1":{title:`The starting file a stock patch expects`,prompt:`You want to apply the change in revise.diff to the working file to make qty=9, while keeping the value staged for the next commit at qty=5. The other four lines must also be kept. Select all options that meet these conditions. Each option runs from the same starting state.`,code:`# ~/patchdesk/  ← current directory
# └── stock.txt
# stock.txt contents:
#   unit=crate
#   lane=coast
#   crew=day
#   qty=2
#   seal=open
# Current directory is a git repository.
# Committed above files as "stock base"
printf 'unit=crate\\nlane=coast\\ncrew=day\\nqty=5\\nseal=open\\n' > stock.txt
git add stock.txt
printf 'unit=crate\\nlane=coast\\ncrew=day\\nqty=9\\nseal=open\\n' > stock.txt
git diff > revise.diff
git show HEAD:stock.txt > stock.txt
____`,hints:[`Separate the comparison base at the moment the patch file was saved from the file overwritten later.`,`Find the old line the patch expects, and check which copy each restore command takes from.`],explanation:`The saved diff is a patch that changes the staged qty=5 into the working file's qty=9. The working file later goes back to HEAD's qty=2, so applying it as is fails because the context does not match. Bringing the staged qty=5 back first with restore without options or with checkout -- lets the patch apply, and the staging area stays at qty=5.`,option_explanations:[`It cannot find qty=5, so the apply is rejected and the working file stays at qty=2.`,`It brings back the staged qty=5, applies the patch and leaves the staged value as it is.`,`It brings back HEAD's qty=2, so the patch is rejected and the working value does not change.`,`The staging area and working file go back to qty=2, and the patch does not apply either.`,`It restores only the working file to the staged qty=5, then applies qty=9.`]}};export{e as default};