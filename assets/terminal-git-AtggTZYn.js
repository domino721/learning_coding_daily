var e={"sh-path-01@v1":{title:`Moving into the reports folder`,prompt:`You start in your home folder (~, full path /home/mina). Choose the output of running the commands below in order.`,hints:[`After each line, write down where the current directory is.`,`The name after cd is looked up inside the current directory. pwd prints the current directory as a full path starting from the top-level /.`],explanation:`The terminal always remembers one current directory (working folder). You start in the home folder /home/mina. cd shop enters shop inside the current directory, and cd reports enters reports inside that shop. The new location carries over to the next command, so pwd (print working directory) prints /home/mina/shop/reports. pwd shows the full path from the top-level /, not just the folder name. On macOS the home folder looks like /Users/mina. When an AI tells you to "move into the project folder and run it", checking where you are with pwd first prevents many errors.`,choice_feedback:{reports:`Did you think pwd shows only the current folder's name?`,"/home/mina":`Did you think a location changed by cd does not carry over to the next command?`,"/home/mina/reports":`Did you think the second cd also starts from home?`}},"sh-path-02@v1":{title:`Hidden settings files`,prompt:`Choose the output of running the two commands below in order. The sort order of names may vary slightly with system settings.`,code:`# ~/app/  ← current directory
# ├── .env
# ├── .gitignore
# ├── data/
# └── main.py
ls
ls -a`,hints:[`First decide whether files and folders whose names start with . appear in ls without options.`,`-a stands for all and shows every hidden entry. It also lists . for the current folder and .. for the parent folder.`],explanation:`ls lists the contents of the current directory but hides entries whose names start with . (hidden files). So the first ls shows only data and main.py. The -a in ls -a is an option asking for all entries, including hidden ones. It also lists . (the current folder) and .. (the folder one level up). Settings files an AI asks you to create, such as .env (secret settings) or .gitignore, are usually hidden, so if you made one and cannot see it, check with ls -a. The sort order of names may vary slightly with system settings.`,choice_feedback:{"data  main.py\n.env  .gitignore  data  main.py":`Did you think -a adds only the hidden files and leaves out . and ..?`,".env  .gitignore  data  main.py\n.  ..  .env  .gitignore  data  main.py":`Did you think ls without options also shows names starting with .?`,"data  main.py\ndata  main.py":`Did you think -a has no effect on the output?`}},"sh-path-03@v1":{title:`Listing the folder above`,prompt:`The current directory is the reports folder. Select all paths that, placed in the blank, list the contents of the shop folder (notes.txt and reports).`,code:`# ~/
# └── shop/
#     ├── notes.txt
#     └── reports/  ← current directory
#         └── 2025.csv
ls ____`,hints:[`In the tree, check whether shop is above or below reports.`,`.. is the folder directly above, . is the current folder, and ~ is the home folder. A path starting with / is a full path searched from the top.`],explanation:`The current directory is /home/mina/shop/reports, and shop is the folder directly above it. .. is the folder directly above, ~/shop is a path starting from home, and /home/mina/shop is an absolute path starting from the top-level /, so all three point to shop and list notes.txt and reports. . is the current folder itself, so it lists 2025.csv, and ../.. is the home folder two levels up, so it lists only shop. Relative paths that start from the current directory, such as .. or ., change meaning depending on where you run them, while paths starting with ~ or / point to the same place wherever you run them. Giving ls a folder path shows that folder's contents without moving into it.`,option_explanations:[`It points to the home folder two levels up, so only shop is listed.`,`An absolute path from the top-level / points to shop from anywhere, so notes.txt and reports are listed.`,`.. points to shop, the folder directly above reports, so notes.txt and reports are listed.`,`. is the current folder reports itself, so 2025.csv inside it is listed.`,`~ is always the home folder /home/mina, so ~/shop points to shop and lists notes.txt and reports.`]},"sh-path-04@v1":{title:`Listing two folders in turn`,prompt:`You wanted to list the reports folder and then the shop folder above it. But the second ls showed the home folder's contents (shop). Keeping the ls lines as they are, choose the line to fix.`,hints:[`Write down the current directory after each cd, and check where you are just before the second ls.`,`.. is the folder one level up. Count how many levels ../.. climbs.`],explanation:`Lines 6 and 7 make the current directory /home/mina/shop/reports, and the ls on line 8 shows 2025.csv. The ../.. on line 9 is .. written twice, so it climbs two levels, past shop up to the home folder. So the ls on line 10 shows the contents of home, which is shop. shop is directly above reports, so changing line 9 to cd .. lists notes.txt and reports. When a path contains .. several times, count one level up for each.`,choice_feedback:{6:`Did you think cd shop went to the wrong place?`,7:`Did you think the second cd started from home and went somewhere else?`}},"sh-path-05@v1":{title:`One cd command for two places`,prompt:`You run the same cd command once in the temp folder and once in the shop folder. Select all commands that, placed in the blanks, move into the reports folder both times.`,hints:[`Follow the path from each of the two places where the blank runs (temp and shop).`,`Paths starting with ~ or / mean the same place everywhere. Paths starting with .. or a name start from just above or inside the place where they run.`],explanation:`~/shop/reports and /home/mina/shop/reports start from home or the top-level /, so they point to the same reports wherever you run them. ../shop/reports is a relative path whose meaning depends on the current directory, but temp and shop are both directly under home, so .. points to home both times and it succeeds in both places this time. shop/reports looks for shop inside temp and inside shop, so it fails both times, and cd reports succeeds only in shop. If a cd command an AI gave you produces "No such file or directory" on your computer, first check which location the path was written relative to. For instructions or scripts used in several places, ~ or absolute paths, which mean the same thing anywhere, are safer.`,option_explanations:[`temp has no reports, so it fails there and prints /home/mina/temp; it reaches reports only from shop.`,`An absolute path from the top-level / reaches the same reports whether run in temp or shop.`,`A relative path looking for shop inside the current folder fails in both, printing /home/mina/temp and /home/mina/shop.`,`temp and shop both sit directly under home, so .. is home each time and it reaches the same reports.`,`~ is the home folder /home/mina wherever you run it, so both runs reach the same reports.`]},"sh-words-01@v1":{title:`Spacing inside a heading`,prompt:`Choose the output of running the two commands below in order.`,code:`echo Sales    report
echo "Sales    report"`,choices:[`Sales    report
Sales    report`,`Sales report
Sales    report`,`Sales report
Sales report`,`Sales report
"Sales    report"`],answer:`Sales report
Sales    report`,hints:[`In the first line, which has no quotes, count how many words echo receives.`,`The shell uses spaces outside quotes only to split words, and echo prints the words it receives with one space between them. Spaces inside quotes stay within a single word.`],explanation:`echo prints the words it receives, separated by single spaces. When you enter a command, the shell (a command interpreter such as bash or zsh) first splits the line into words at spaces. The first line becomes three words, echo, Sales and report, and the run of spaces only separates them and disappears, so "Sales report" is printed. In the second line the quotes bind "Sales    report" into one word, so the spacing stays, and the shell removes the quotes themselves before passing it to echo. If a command from an AI wraps a value or file name containing spaces in quotes, keep those quotes as they are.`,choice_feedback:{"매출    보고서\n매출    보고서":`Did you think the spacing you typed is printed as is even without quotes?`,"매출 보고서\n매출 보고서":`Did you think the quotes make no difference to the output?`,'매출 보고서\n"매출    보고서"':`Did you think the quotes are printed as characters too?`}},"sh-words-02@v1":{title:`Collecting CSV file names`,prompt:`Choose the output of running the two commands below in order.`,code:`# ~/data/  ← current directory
# ├── feb.csv
# ├── jan.csv
# └── memo.txt
echo *.csv
echo "*.csv"`,hints:[`Match what the shell turns *.csv in the first line into, before passing it to echo, against the file names in the tree.`,`* means "any characters, any number of them", and the shell replaces it with matching file names before running the command. It is not replaced inside quotes.`],explanation:`* is a wildcard meaning "any characters, any number of them". Before running the command, the shell replaces *.csv with the names of the files in the current directory that end in .csv, in name order, and passes them to echo, so the first line prints feb.csv jan.csv. echo never sees the *; it just prints the names it receives. In the second line the quotes keep *.csv as plain text, so it is printed unchanged. Commands an AI gives you, such as rm *.log or mv *.csv data/, expand to the files in the current directory the moment you run them, so echoing the same pattern first shows which files will be affected.`,choice_feedback:{"*.csv\n*.csv":`Did you think an unquoted *.csv stays as literal text instead of expanding?`,"feb.csv jan.csv\nfeb.csv jan.csv":`Did you think a * inside quotes is also replaced with file names?`,"feb.csv jan.csv memo.txt\n*.csv":`Did you think *.csv picks every file?`}},"sh-words-03@v1":{title:`A note with a space in its name`,prompt:`These commands back up the meeting notes, check their contents, then rename the plan file. Running them printed two "No such file or directory" errors. Choose the line to fix.`,code:`# ~/
# └── docs/
#     ├── meeting notes.txt
#     ├── plan.txt
#     └── todo.txt
# docs/meeting notes.txt contents:
#   Meeting at 3
cd docs
cp "meeting notes.txt" backup.txt
cat meeting notes.txt
mv plan.txt "old plan.txt"`,hints:[`Note that there are two error lines. When one command receives two names that do not exist, it reports two errors.`,`The shell splits words at spaces. A quoted part is one word even if it contains spaces.`],explanation:`The shell splits a command line into words at spaces and keeps a quoted part as one word even if it contains spaces. Line 9 passes "meeting notes.txt" as one word, so the backup works, and line 11 also renames the file to the single new name "old plan.txt". Only line 10 lacks quotes, so cat receives two names, meeting and notes.txt, and since neither file exists it prints "No such file or directory" twice. Changing it to cat "meeting notes.txt" or cat meeting\\ notes.txt prints Meeting at 3. If an error message names only part of a file name, the name was split at a space. When you adapt an AI's command to your own files, wrap names containing spaces in quotes.`,choice_feedback:{8:`Did you think cd docs failed, so no file could be found?`,9:`Did you think the quoted name made cp fail?`,11:`Did you think putting a space in the new name causes an error?`}},"sh-words-04@v1":{title:`Moving only two files`,prompt:`You want to move only a.csv and b.csv into the data folder and leave everything else in place. Select all commands that, placed in the blank, do that.`,code:`# ~/work/  ← current directory
# ├── a.csv
# ├── ab.csv
# ├── b.csv
# ├── data/
# └── notes.txt
____`,hints:[`For each option, use the tree to write down which file names the shell turns each name containing * into. Check whether ab.csv gets caught too.`,`* matches any characters, any number of them, including none. A quoted "a.csv b.csv" becomes one name containing a space. ./ means the current folder.`],explanation:`mv a.csv b.csv data/ receives the two files to move and then the destination folder. mv ./a.csv ./b.csv data is the same command with ./ (the current folder) added and the trailing / after the folder dropped, so both move only the two files. *.csv also picks ab.csv, which ends in .csv, and moves three files, and a*.csv picks both a.csv and ab.csv, which start with a, so ab.csv goes along as well. Quoting "a.csv b.csv" makes it a single name containing a space, so mv only reports that no such file exists and moves nothing. The files a pattern picks depend on what is in the folder when you run it, so if an mv or rm from an AI contains *, echo the same pattern first to check the list of targets.`,option_explanations:[`a*.csv picks both a.csv and ab.csv, which start with a, so three files including ab.csv move into data.`,`./a.csv is a.csv in the current folder, and data and data/ are the same folder, so only the two files move.`,`*.csv also picks ab.csv, which ends in .csv, so all three files move into data.`,`mv takes a.csv and b.csv, then moves both into the last argument, the folder data/, so only the two files go in.`,`The quotes make one name containing a space, so mv only reports that no such file exists and nothing moves.`]},"sh-files-01@v1":{title:`Backing up notes.txt`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/shop/  ← current directory
# └── notes.txt
mkdir backup
cp notes.txt backup/
ls
ls backup`,hints:[`After cp runs, check whether notes.txt remains in shop, in backup, or in both.`,`mkdir makes a new folder, and cp makes a copy while leaving the original in place. Given a folder name, ls shows only the names inside that folder.`],explanation:`mkdir backup creates an empty folder named backup in the current directory (make directory). cp notes.txt backup/ makes a copy of notes.txt inside backup and leaves the original in place (cp is copy). So the first ls shows both the folder backup and the original notes.txt, and ls backup shows notes.txt, the only name inside that folder. ls shows names only, without paths. The command that moves the original is mv, so the difference between cp and mv is whether the same name remains in two places or one. That is also why an AI tells you to make a copy with cp before editing a settings file: the original stays intact.`,choice_feedback:{"backup\nnotes.txt":`Did you think cp moves the file?`,"backup  notes.txt\nbackup/notes.txt":`Did you think ls with a folder name shows the files inside with their paths?`,"notes.txt\nnotes.txt":`Did you think a newly made folder does not appear in the ls list?`}},"sh-files-02@v1":{title:`Tidying up a draft`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/report/  ← current directory
# ├── docs/
# └── draft.txt
mv draft.txt final.txt
mv final.txt docs
ls
ls docs`,hints:[`After each mv, write down the names in the report folder and in the docs folder.`,`If the last name given to mv is an existing folder, mv moves the file into it; if the name does not exist, mv renames the file to it. Either way, the original name disappears.`],explanation:`mv is short for move, and what it does depends on the last name you give it. In the first line, final.txt does not exist yet, so draft.txt is renamed to final.txt. In the second line, docs is an existing folder, so final.txt moves into it. Either way the name disappears from its original place, so ls shows only docs and ls docs shows only final.txt. The result depends on whether the last name exists as a folder, so before running an mv from an AI, check with ls that the destination folder exists.`,choice_feedback:{"docs  draft.txt  final.txt\nfinal.txt":`Did you think mv leaves the original in place, like cp?`,"docs\ndocs":`Did you think mv A B always renames A to B?`,"docs  final.txt\nfinal.txt":`Did you think the original stays behind when you move a file into a folder?`}},"sh-files-03@v1":{title:`Swapping in a new config file`,prompt:`You want to keep the existing config.txt in a backup folder and then replace config.txt with the contents of new.txt. Pick three lines and stack them in the order they run. One line is not used.`,code:`# ~/app/  ← current directory
# ├── config.txt
# └── new.txt
# config.txt contents:
#   mode=old
# new.txt contents:
#   mode=new`,hints:[`First think about what happens to the existing contents of config.txt the moment mv new.txt config.txt runs.`,`mv and cp overwrite an existing file with the same name without asking. The backup must happen before the overwrite, and the folder you copy into must exist before the copy.`],explanation:`First create the backup folder with mkdir backup, put a copy of the old settings in it with cp config.txt backup/, then move the new settings into place with mv new.txt config.txt. mv and cp overwrite an existing file of the same name without confirmation, so running mv first erases the old contents, and the backup gets the new contents instead. Running cp before creating the folder fails because backup does not exist. rm config.txt only deletes the original and does not put the new contents in place. When an AI says "replace the settings file with this content", keeping a copy first lets you restore it if something goes wrong.`},"sh-files-04@v1":{title:`Emptying the build folder`,prompt:`You ran the commands an AI gave you to empty the build folder. Instead of just the files in build, everything disappeared, including main.py and README.md in the project folder. Keeping the rm line as it is, choose the line to fix.`,code:`# ~/project/  ← current directory
# ├── build/
# │   ├── app.bin
# │   └── cache.tmp
# ├── main.py
# └── README.md
cd buld
rm -r *
cd ~/project
ls`,hints:[`Trace back where the current directory was at the moment rm -r * ran.`,`When cd fails, the current directory does not change and the next command still runs. The * in rm -r * expands relative to the current directory at the moment it runs.`],explanation:`buld on line 7 is a typo for build, so cd prints a "No such file or directory" error and the current directory stays in project. The terminal keeps running the next line even after an error, so rm -r * on line 8 expands to every name in project (build, main.py, README.md) and deletes them, folders included (-r is the option that deletes inside folders). Changing line 7 to cd build deletes only app.bin and cache.tmp inside build and leaves the project files alone. rm does not go through a trash can, so it cannot be undone. Before a delete command, check your location with pwd, or tie the commands together like cd build && rm -r * so the delete runs only if the move succeeded (&& runs the next command only when the previous one succeeds).`,choice_feedback:{9:`Did you think cd ~/project widened what got deleted?`,10:`Did you think ls cleaned up files while listing them?`}},"sh-redirect-01@v1":{title:`Writing a work log`,prompt:`Choose the output of running the commands below in order.`,code:`echo "Start" > log.txt
echo "Loading" > log.txt
echo "Done" >> log.txt
cat log.txt`,choices:[`Loading
Done`,`Start
Loading
Done`,`Start
Done`,`Done`],answer:`Loading
Done`,hints:[`After each line, write down what log.txt contains.`,`> empties the file and writes it fresh, while >> appends after the existing contents. The output that would appear on screen goes into the file instead.`],explanation:`echo normally prints to the screen, but adding > filename sends that output into the file instead (redirection). > creates the file if it does not exist, and if it does, empties it before writing. So on the second line "Start" is erased and only "Loading" remains. >> appends to the end without emptying, so after the third line log.txt has two lines, Loading and Done, and cat (the command that prints file contents) shows those two lines. In a command from an AI, the single difference between > and >> can wipe out an entire existing log, so when adding to a log file, make sure it uses >>.`,choice_feedback:{"시작\n로딩\n완료":`Did you think > appends to the end like >>?`,완료:`Did you think >> also rewrites the file from scratch?`,"시작\n완료":`Did you think > does not write to a file that already exists?`}},"sh-redirect-02@v1":{title:`Finding the first error`,prompt:`Choose the output of running the command below.`,code:`# ~/app/  ← current directory
# └── app.log
# app.log contents:
#   INFO server started
#   ERROR connection failed
#   INFO reconnected
#   ERROR timed out
grep ERROR app.log | head -n 1`,choices:[`INFO server started`,`ERROR timed out`,`ERROR connection failed
ERROR timed out`,`ERROR connection failed`],answer:`ERROR connection failed`,hints:[`First write down the lines printed by the command left of |, then imagine those lines going into the command on the right.`,`grep ERROR keeps only lines containing ERROR, and head -n 1 keeps only the first of the lines it receives.`],explanation:`grep ERROR app.log picks out and prints only the lines in app.log that contain ERROR. The pipe | passes that output to the command on the right as input instead of to the screen, so head -n 1 keeps only the first of the two filtered lines, not the first line of the whole file. So the earliest error, ERROR connection failed, is printed. To see the last one, use tail -n 1. Combinations like grep ... | head or grep ... | tail, which an AI often suggests when tracking down a cause in a long log, can be read one filtering step at a time from left to right.`,choice_feedback:{"INFO 서버 시작":`Did you think head reads the first line of the file?`,"ERROR 연결 실패\nERROR 시간 초과":`Did you think head -n 1 leaves the output unchanged?`,"ERROR 시간 초과":`Did you think head picks the last line?`}},"sh-redirect-03@v1":{title:`Saving results and errors separately`,prompt:`You want to save normal output to out.txt and error messages to err.txt separately. Select all options that, placed in the blank, do that.`,code:`# ~/app/  ← current directory
# └── a.txt
# a.txt contents:
#   first result
cat a.txt missing.txt ____`,hints:[`cat sends the contents of a.txt and the error message about missing.txt through different channels. For each option, write down separately which file each channel goes to.`,`> sends normal output (standard output) to a file, and 2> sends error messages (standard error). 2>&1 sends errors to the same place as normal output, and if the same channel is redirected twice, only the last one counts.`],explanation:`A program sends normal results to standard output and error messages through a separate channel called standard error. > (the same as 1>) sends standard output to a file and 2> sends standard error, so both > out.txt 2> err.txt and the reordered 2> err.txt > out.txt put the result in out.txt and the error in err.txt. 2>&1 sends errors to the same place as normal output, so both end up mixed in out.txt. 2> out.txt > err.txt swaps the roles, and > out.txt >> err.txt redirects standard output twice, so the result lands in the last file, err.txt, and the error stays on screen. A trailing 2>&1 or 2>/dev/null (discard errors) in an AI's command can hide error messages, so when troubleshooting, remove that part and run the command again.`,option_explanations:[`> sends only standard output and 2> only standard error, so out.txt gets the first result and err.txt the missing.txt error.`,`The two channels are separate, so swapping the order still puts the result in out.txt and the error in err.txt.`,`The roles of 2> and > are swapped, so out.txt gets the missing.txt error and err.txt gets the first result.`,`2>&1 sends the error to out.txt along with normal output, so both mix there and err.txt is never created.`,`>> also redirects standard output, so the result lands in err.txt, out.txt stays empty, and the error stays on screen.`]},"sh-redirect-04@v1":{title:`Sorting a name list in place`,prompt:`You tried to sort names.txt alphabetically and save it to the same file. But when the last line printed names.txt, nothing appeared. Choose the line to fix.`,code:`# ~/team/  ← current directory
# └── names.txt
# names.txt contents:
#   park
#   kim
#   lee
cp names.txt backup.txt
sort names.txt > names.txt
cat backup.txt
cat names.txt`,hints:[`Go through what each line does to names.txt to find where its contents disappeared.`,`The shell empties the file that > points to before running the command. Think about what is left in that file when sort starts reading.`],explanation:`The shell processes > names.txt before running sort, turning names.txt into an empty file. When sort then reads names.txt, it is already empty, so there is nothing to sort, and that empty result is saved. The cp on line 7 only makes a copy, so backup.txt is intact, and the cat on line 10 just shows the file that has been emptied. Changing line 8 to sort -o names.txt names.txt makes sort save only after reading everything, leaving kim, lee and park in order. Saving to another file and swapping it in with mv (sort names.txt > sorted.txt, then mv sorted.txt names.txt) is also safe. Writing back with > into the file being read empties it with any command, such as grep or cut, so watch for this in commands from an AI as well.`,choice_feedback:{7:`Did you think cp moved the original, leaving names.txt empty?`,10:`Did you think cat failed to read the sorted result?`}},"sh-chain-01@v1":{title:`After cd into a missing folder`,prompt:`There is no folder named reports yet. Choose what appears on screen when you run the two lines below in order.`,code:`cd reports && echo "Entered"
cd reports ; echo "Continued"`,choices:[`bash: cd: reports: No such file or directory
Entered
bash: cd: reports: No such file or directory
Continued`,`bash: cd: reports: No such file or directory
bash: cd: reports: No such file or directory`,`bash: cd: reports: No such file or directory
bash: cd: reports: No such file or directory
Continued`,`bash: cd: reports: No such file or directory
Continued`],answer:`bash: cd: reports: No such file or directory
bash: cd: reports: No such file or directory
Continued`,hints:[`First decide whether each cd succeeds, then check, for each connector, whether the echo after it runs.`,`&& runs the next command only if the previous one succeeded, and ; runs the next command regardless. A failed cd prints an error message.`],explanation:`There is no reports folder, so both cd commands print a "No such file or directory" error and fail. && means "run the next command if the previous one succeeds", so the echo on the first line does not run. ; merely separates commands that run in sequence, so echo "Continued" runs even though the previous command failed. A failed command's error message appears on screen regardless of the connector. When an AI chains commands with &&, as in cd my-app && python3 main.py, the point is to stop there if an earlier step fails, so changing && to ; or running the parts on separate lines can let later steps run after a failure. In zsh, the default shell on macOS, the same error looks slightly different, like cd: no such file or directory: reports.`,choice_feedback:{"bash: cd: reports: No such file or directory\n들어감\nbash: cd: reports: No such file or directory\n계속함":`Did you think && also runs the next command whether or not the previous one succeeded?`,"bash: cd: reports: No such file or directory\nbash: cd: reports: No such file or directory":`Did you think ; also stops when the previous command fails?`,"bash: cd: reports: No such file or directory\n계속함":`Did you think a line chained with && prints no error message either?`}},"sh-chain-02@v1":{title:`Checking whether cd worked`,prompt:`Choose what appears on screen when you run the commands below in order.`,code:`# ~/
# └── shop/
cd market
echo $?
cd shop || echo "move failed"
echo $?`,choices:[`bash: cd: market: No such file or directory
1
0`,`bash: cd: market: No such file or directory
1
move failed
0`,`bash: cd: market: No such file or directory
0
1`,`bash: cd: market: No such file or directory
1
1`],answer:`bash: cd: market: No such file or directory
1
0`,hints:[`Check in the tree which of market and shop actually exists, and decide whether each cd succeeds or fails.`,`When a command finishes, it leaves a number called an exit code: 0 for success, nonzero for failure. echo $? shows the exit code of the command just before it. || runs the next command only if the previous one failed.`],explanation:`Every command leaves a number called an exit code when it finishes; 0 means success and a nonzero number such as 1 means failure. market does not exist, so cd prints an error and leaves 1, making the first echo $? print 1. shop exists, so cd succeeds, and || runs the next command only if the previous one failed, so "move failed" is not printed. The last $? is 0, the result of the line just before it. Note that in the shell 0 means success, unlike Python, where True is 1 and False is 0. A || echo "..." in a script an AI wrote is there to tell you when the previous step failed.`,choice_feedback:{"bash: cd: market: No such file or directory\n0\n1":`Did you think success is 1 and failure is 0?`,"bash: cd: market: No such file or directory\n1\n이동 실패\n0":`Did you think || runs the next command even when the previous one succeeds?`,"bash: cd: market: No such file or directory\n1\n1":`Did you think $? keeps remembering the first failure?`}},"sh-chain-03@v1":{title:`Checking the steps of a report build`,prompt:`You ran the four steps an AI gave you and got the result shown in the comments below the code, and the sales line (kim 3000) is missing from the report. Choose the line to fix.`,code:`# ~/report/  ← current directory
# ├── notes.txt
# └── sales.txt
# notes.txt contents:
#   Q3 report
# sales.txt contents:
#   kim 3000
mkdir out && echo "Step 1"
cat notes.txt > out/r.txt && echo "Step 2"
cat sale.txt >> out/r.txt && echo "Step 3"
cat out/r.txt && echo "Step 4"
# Output
# Step 1
# Step 2
# cat: sale.txt: No such file or directory
# Q3 report
# Step 4`,hints:[`Connect the step marker missing from the output with the error message that appears in its place.`,`The echo after && runs only if the previous command succeeded. An error message tells you the name the failed command received.`],explanation:`Each line's && echo "Step N" leaves a marker only if the previous command succeeded. The output has Steps 1, 2 and 4 but not Step 3, and right in its place is "cat: sale.txt: No such file or directory", so the cat on line 10 failed. The actual file name is sales.txt, but it was written as sale.txt, so cat looked for a file that does not exist, and the sales line was never appended to out/r.txt. Line 11 is a separate line, not chained to the previous one with &&, so it still ran even though Step 3 failed. Fixing the name on line 10 to sales.txt shows Step 3 and puts kim 3000 in the report. After running several steps, matching error messages against the step markers tells you quickly which command they came from.`,choice_feedback:{11:`Did you think the last cat printed everything except the sales line?`,9:`Did you think the line written with > erased later contents, dropping the sales line?`,8:`Did you think creating the folder failed?`}},"sh-chain-04@v1":{title:`Deleting only temp files`,prompt:`This cleanup command deletes only the .tmp files inside the cache folder. This time, the cache folder does not exist yet. Select all commands that, placed in the blank, delete none of the files in the app folder.`,code:`# ~/app/  ← current directory
# ├── draft.tmp
# ├── main.py
# └── notes.txt
____`,choices:[`cd cache; rm *.tmp`,`cd cache && rm *.tmp || echo "failed"`,`rm cache/*.tmp`,`cd cache && rm *.tmp`,`cd cache || rm *.tmp`],hints:[`cache does not exist, so cd cache fails. For each option, check whether rm *.tmp runs after that failure and, if it does, where the current directory is.`,`&& runs the next command only on success, || only on failure, and ; always. In a && b || c, if a fails, b is skipped and c runs.`],explanation:`The cache folder does not exist, so cd cache fails and the current directory stays in app. In cd cache && rm *.tmp, && sees the failure and skips rm, and the version with || echo "failed" added also skips rm and runs only echo, so both are safe. rm cache/*.tmp picks names inside cache without moving, but since the folder does not exist, it only reports that there is nothing to delete. On the other hand, ; runs rm regardless of the failure, and || runs rm only on failure, so both expand *.tmp in the app folder and delete draft.tmp. If a cleanup script from an AI follows cd with ; or a line break, the delete command can run even after the move fails.`,option_explanations:[`; runs rm even though cd failed, so *.tmp expands in the app folder and draft.tmp is deleted.`,`When cd fails, && skips rm and only the echo after || runs, so draft.tmp stays.`,`cache/*.tmp picks names inside cache without moving, but the folder is missing, so it only reports nothing to delete.`,`&& skips rm when cd fails, so no file in the app folder is deleted.`,`|| runs rm only when cd fails, so draft.tmp in the app folder is deleted right away.`]},"sh-env-01@v1":{title:`A greeting variable`,prompt:`Choose the output of running the commands below in order.`,hints:[`In each of the three echo lines, check whether the name after $ matches the variable you actually created, and which kind of quotes it is in.`,`$name inside double quotes is replaced with the variable's value, while inside single quotes it stays as literal text. A variable that was never created becomes an empty value.`],explanation:`name=mina creates a variable called name (there must be no spaces around =). $name inside double quotes is replaced with its value before running, giving hi mina, and inside single quotes $ is an ordinary character, so hi $name comes out as is. $nmae on the third line is spelled differently, so it is a variable that was never created, and the shell replaces it with an empty value without any error, so only hi is printed. A typo in a variable name causes no error, so it is hard to spot. Check that each $name in an AI's command matches the name created earlier, letter for letter.`,choice_feedback:{"hi mina\nhi mina\nhi":`Did you think $name is replaced with its value inside single quotes too?`,"hi mina\nhi $name\nhi $nmae":`Did you think a variable that was never created stays as literal text?`,"hi mina\nhi $name\nhi mina":`Did you think a similar spelling is read as the same variable?`}},"sh-env-02@v1":{title:`Handing an API URL to Python`,prompt:`show.py reads the environment variable API_URL and prints it, or prints "missing" if it is not set. Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
# └── show.py
# show.py contents:
#   import os
#   print(os.environ.get("API_URL", "missing"))
API_URL=http://localhost:8000
echo "Terminal: $API_URL"
python3 show.py
export API_URL
python3 show.py`,choices:[`Terminal: http://localhost:8000
missing
http://localhost:8000`,`Terminal:
missing
http://localhost:8000`,`Terminal: http://localhost:8000
http://localhost:8000
http://localhost:8000`,`Terminal: http://localhost:8000
missing
missing`],answer:`Terminal: http://localhost:8000
missing
http://localhost:8000`,hints:[`echo reads the variable in the terminal itself, while python3 show.py is a separate program that reads it. Think about the two cases separately.`,`A variable created in the terminal is passed to programs run afterward as an environment variable only after you export it.`],explanation:`API_URL=http://localhost:8000 creates a variable that exists only inside the current terminal. So echo, which the terminal reads directly, shows the value, but python3 show.py is a separate program the terminal launches, so it does not receive this variable and prints "missing". export API_URL marks the variable as an environment variable to hand to programs run from now on, so the python3 show.py after it prints the URL. You can also create and export it at once, as in export API_URL=http://localhost:8000. When an AI says "set an environment variable", typing only name=value without export leaves the program unable to see the value.`,choice_feedback:{"터미널: http://localhost:8000\nhttp://localhost:8000\nhttp://localhost:8000":`Did you think programs you run see a variable created in the terminal right away?`,"터미널:\n없음\nhttp://localhost:8000":`Did you think the variable only comes into existence when you export it?`,"터미널: http://localhost:8000\n없음\n없음":`Did you think export has no effect on a variable that already exists?`}},"sh-env-03@v1":{title:`Running tools by name alone`,prompt:`You want to run the tools in ~/scripts and ~/tools by name alone (in the tree, a * after a name marks a file with execute permission). But greet ran, while backup gave bash: backup: command not found. If the tools must run by name alone, choose the line to fix.`,code:`# ~/  ← current directory
# ├── scripts/
# │   └── backup*
# └── tools/
#     └── greet*
# scripts/backup contents:
#   #!/bin/bash
#   echo "Backup done"
# tools/greet contents:
#   #!/bin/bash
#   echo "Hello there"
export PATH="$HOME/tools:$PATH"
cd ~/scripts
greet
backup`,hints:[`command not found does not mean the file is missing; it means the command was not found in the list of folders searched for commands. Find where that list is set.`,`PATH is a list of folders separated by :, and a command given by name alone is searched for in these folders from the front. The current folder is not in that list.`],explanation:`A command given by name alone is looked up not in the current folder but in the folders listed in PATH (separated by :), from the front. Line 12 added only ~/tools to the front of PATH, so greet is found, but backup in ~/scripts is not. Being inside ~/scripts after line 13 does not help, because the current folder is not in PATH (a file in the current folder runs with a path, such as ./backup). Changing line 12 to export PATH="$HOME/scripts:$HOME/tools:$PATH" finds both folders and prints Backup done as well. The trailing :$PATH keeps the original list (the folders holding ls, git and so on); if an AI's PATH change leaves it out, even basic commands become command not found.`,choice_feedback:{13:`Did you think being in backup's folder lets you run it by name alone?`,15:`Did you think the name backup was mistyped?`,14:`Did you think running greet changed something, so backup could not be found?`}},"sh-env-04@v1":{title:`Getting a .env key into a program`,prompt:`Following an AI's instructions, you wrote API_KEY in a .env file, but python3 app.py prints None. Select all lines that, placed in the blank, make it print test-123.`,code:`# ~/app/  ← current directory
# ├── .env
# └── app.py
# .env contents:
#   API_KEY=test-123
# app.py contents:
#   import os
#   print(os.environ.get("API_KEY"))
____
python3 app.py`,hints:[`python3 app.py is a new program the terminal launches. After each option runs, check whether API_KEY has been exported.`,`source only runs the file's lines in the current terminal. set -a automatically exports variables created after it, and $(command) is replaced with that command's output.`],explanation:`Neither the terminal nor python3 reads the .env file on its own. source .env runs the line API_KEY=test-123 from the file in the current terminal, creating the variable without exporting it, so the newly launched app.py still prints None. Writing only API_KEY=test-123 in the blank gives None for the same reason. In export $(cat .env), the $( ) part is replaced with the file contents, becoming export API_KEY=test-123; set -a automatically exports every variable created in between; and export API_KEY=test-123 exports it directly. When an AI tells you to use .env, check whether the code has a part that reads the file, such as load_dotenv() from python-dotenv, or whether you must export the values before running. export $(cat .env) breaks if values contain spaces or # comments, so use it only for simple files.`,option_explanations:[`set -a exports every variable created in between, so the API_KEY made by source .env reaches app.py.`,`It only creates the variable without exporting it, so the newly launched app.py does not get it and prints None.`,`The value is exported directly, so the newly launched app.py receives test-123 as the environment variable API_KEY.`,`source only runs the line API_KEY=test-123 in the current terminal without exporting it, so app.py prints None.`,`The $( ) part becomes the file contents, giving export API_KEY=test-123, so app.py receives test-123.`]},"sh-script-01@v1":{title:`A greeting script that takes a name`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/  ← current directory
# └── hello.sh
# hello.sh contents:
#   echo "Hi $1, welcome"
bash hello.sh mina
bash hello.sh`,choices:[`Hi mina, welcome
Hi , welcome`,`Hi mina, welcome
Hi mina, welcome`,`Hi $1, welcome
Hi $1, welcome`,`Hi mina, welcome
bash: $1: unbound variable`],answer:`Hi mina, welcome
Hi , welcome`,hints:[`Think about what the word typed after bash hello.sh turns into inside the script.`,`$1 is the first value (argument) given after the file name when you run the script. An argument you did not give becomes an empty value.`],explanation:`bash hello.sh runs the commands in the file hello.sh with bash. Words typed after the file name are passed as arguments, and inside the script $1 becomes the first argument and $2 the second. So the first run prints Hi mina, welcome. The second run has no argument, so $1 becomes empty and Hi , welcome comes out without any error. Arguments are received fresh on every run, so the earlier mina does not carry over. When an AI says "run it like bash deploy.sh prod", prod goes into the script's $1.`,choice_feedback:{"안녕하세요, $1님\n안녕하세요, $1님":`Did you think $1 is printed as literal text?`,"안녕하세요, mina님\n안녕하세요, mina님":`Did you think the argument from the earlier run carries over to the next one?`,"안녕하세요, mina님\nbash: $1: unbound variable":`Did you think leaving out the argument causes an error?`}},"sh-script-02@v1":{title:`Running a script directly`,prompt:`The current directory is the tools folder (in the tree, a * after a name marks a file with execute permission). Choose the output of running the commands below in order.`,code:`# ~/tools/  ← current directory
# └── run.sh
# run.sh contents:
#   #!/bin/bash
#   echo "It ran"
./run.sh
run.sh
chmod +x run.sh
./run.sh`,choices:[`bash: ./run.sh: Permission denied
bash: run.sh: command not found
It ran`,`It ran
It ran
It ran`,`It ran
bash: run.sh: command not found
It ran`,`bash: ./run.sh: Permission denied
It ran
It ran`],answer:`bash: ./run.sh: Permission denied
bash: run.sh: command not found
It ran`,hints:[`./run.sh means "run run.sh in the current folder directly", while run.sh is a command given by name alone. Work out where each form looks for the file.`,`Running a file directly requires execute permission, which chmod +x grants. A command given by name alone is searched for only in the PATH folders, and the current folder is not in PATH.`],explanation:`./run.sh asks to run run.sh in the current folder (.) directly, like a program, so it needs execute permission. At first there is no permission, so you get Permission denied. Writing just run.sh searches only the PATH folders, and the current folder is not in PATH, so you get command not found. After chmod +x run.sh grants execute permission, ./run.sh runs and prints It ran. To run it without the permission, you can also have bash read the file, as in bash run.sh. If an AI tells you to run ./install.sh and you get Permission denied, check its contents first and then use chmod +x. In zsh on macOS, the same errors look like zsh: permission denied: ./run.sh and zsh: command not found: run.sh.`,choice_feedback:{"실행됨\nbash: run.sh: command not found\n실행됨":`Did you think calling it with ./ runs it even without execute permission?`,"bash: ./run.sh: Permission denied\n실행됨\n실행됨":`Did you think the bare name runs the file in the current folder even without execute permission?`,"실행됨\n실행됨\n실행됨":`Did you think the file runs however you call it, as long as it exists?`}},"sh-script-03@v1":{title:`Where the report script runs from`,prompt:`make.sh is a script that prints sales.txt from the same folder, and the current directory is the home folder. Select all commands that, placed in the blank, print both the heading line (== Sales ==) and the contents of sales.txt.`,code:`# ~/  ← current directory
# └── report/
#     ├── make.sh
#     └── sales.txt
# report/make.sh contents:
#   echo "== Sales =="
#   cat sales.txt
# report/sales.txt contents:
#   kim 3000
#   lee 1500
____`,hints:[`For each option, work out which folder the cat sales.txt inside make.sh runs in when the blank command finishes.`,`A relative path inside a script is resolved from the current directory where the script was run, not from where the script file is.`],explanation:`cat sales.txt inside make.sh uses a relative path, so it looks for sales.txt in the current directory where the script was run, not in report, where the script file lives. bash report/make.sh runs from home, so the heading appears but cat fails with "No such file or directory". Moving with cd report first makes the script run in report too, so both lines appear, and since cd succeeds, chaining with && or ; gives the same result. bash make.sh fails because that file is not in home, and bash report/make.sh after moving looks for report inside report again, so it fails too. If a script an AI made says it cannot find a file, first check whether you followed the run location in the instructions (for example, run it from the project folder).`,option_explanations:[`make.sh is not in the current directory, home, so you only get an error that the file to run cannot be found.`,`After moving, it looks for report/make.sh inside report again, so you only get an error that the file is missing.`,`It moves into report first, so the script runs there too and cat finds sales.txt, printing the heading and contents.`,`cd succeeds, so ; gives the same result as &&, and the script running in report finds sales.txt.`,`The heading appears, but cat sales.txt looks for the file in home, where the script was run, and fails.`]},"sh-script-04@v1":{title:`Ways to run a setup script`,prompt:`setup.sh is a setup script that moves into the project folder and sets MODE. Select all commands that, placed in the blank and run, make the two lines below print /home/mina/project and MODE=dev.`,code:`# ~/  ← current directory
# ├── project/
# └── setup.sh*
# setup.sh contents:
#   #!/bin/bash
#   cd project
#   export MODE=dev
____
pwd
echo "MODE=$MODE"`,hints:[`For each option, work out whether the cd and export in setup.sh run in the current terminal or in a newly started shell.`,`A script run with bash, sh or ./ runs in a child shell, and the changed location and variables vanish with it when it ends. source and a leading . command run it in the current shell.`],explanation:`bash setup.sh, sh setup.sh and ./setup.sh all start a new shell (a child shell) to run the script. cd project and export MODE=dev run inside it, but that shell disappears when the script ends, so the original terminal stays in home and MODE is empty. source setup.sh and . ./setup.sh run the lines one by one in the current terminal, so the move and the variable remain, and /home/mina/project and MODE=dev are printed. That is also why you use source .venv/bin/activate to turn on a virtual environment: it has to change the current terminal's PATH. In zsh on macOS, the . command looks up a name without / only in PATH, so adding a path, as in . ./setup.sh, is safer than . setup.sh.`,option_explanations:[`A . command at the start of a line is the same as source, so cd and export run in the current terminal and stay.`,`It runs in a new child shell that vanishes at the end, so the terminal stays in /home/mina and MODE is empty.`,`Even with execute permission, ./ runs it in a new shell that ends, so you get /home/mina and an empty MODE.`,`sh also runs it in a new shell, so its cd and export do not stay in the terminal, giving /home/mina and MODE=.`,`source runs the lines one by one in the current terminal, so cd project and export MODE=dev stay in effect.`]},"sh-python-01@v1":{title:`Checking for a data file`,prompt:`You start in the home folder. Choose the output of running the commands below in order.`,code:`# ~/  ← current directory
# └── app/
#     ├── check.py
#     └── data/
#         └── a.csv
# app/check.py contents:
#   import os
#   here = os.getcwd()
#   print(here, os.path.exists("data/a.csv"))
python3 app/check.py
cd app
python3 check.py`,hints:[`os.getcwd() returns the current directory at the moment the program runs. First decide where the current directory is for each of the two runs.`,`A relative path such as "data/a.csv" is resolved from the current directory, not from where the script file is.`],explanation:`python3 app/check.py runs from home, so os.getcwd() is /home/mina, and the relative path data/a.csv is also looked up from home; /home/mina/data/a.csv does not exist, so the result is False. Running it after cd app makes the current directory /home/mina/app, so app/data/a.csv is found and the result is True. Running a script by giving its file path does not change Python's current directory. If code an AI wrote uses a relative path such as open("data/a.csv") and raises FileNotFoundError, check which folder the instructions said to run it from, or check your current directory with pwd.`,choice_feedback:{"/home/mina/app True\n/home/mina/app True":`Did you think Python runs in the folder where the script file is?`,"/home/mina True\n/home/mina/app True":`Did you think files are found relative to the script's folder even when the current directory is home?`,"/home/mina False\n/home/mina/app False":`Did you think relative paths are always resolved from the home folder?`}},"sh-python-02@v1":{title:`Where python points after activation`,prompt:`You start in the app folder. Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
# └── main.py
python3 -m venv .venv
source .venv/bin/activate
which python
which pip`,hints:[`Think about what source .venv/bin/activate changes in PATH and what which shows.`,`activate puts the .venv/bin folder at the front of PATH. which shows, as a full path, which file in PATH a command given by name runs.`],explanation:`python3 -m venv .venv creates a virtual environment folder named .venv inside app and puts python and pip in its bin folder. source .venv/bin/activate puts this bin folder at the front of PATH, so python and pip given by name afterward run the ones inside the virtual environment. which shows the full path of the file a command runs, so /home/mina/app/.venv/bin/python and /home/mina/app/.venv/bin/pip are printed. That is why pip install after activating the environment installs only into this project's .venv. If you installed something as an AI instructed and still get ModuleNotFoundError, first check with which python whether the virtual environment is active. On Windows, the Scripts folder is used instead of bin.`,choice_feedback:{"/usr/bin/python\n/usr/bin/pip":`Did you think the python and pip already on the computer are still used after creating and activating a virtual environment?`,".venv/bin/python\n.venv/bin/pip":`Did you think which shows a short path relative to the current directory?`,"/home/mina/app/.venv/bin/python\n/usr/bin/pip":`Did you think a virtual environment changes only python and leaves pip as it was?`}},"sh-python-03@v1":{title:`When the app package cannot be found`,prompt:`You ran the shop project an AI made and got ModuleNotFoundError: No module named 'app'. Without editing the Python files, choose the line to fix.`,code:`# ~/  ← current directory
# └── shop/
#     └── app/
#         ├── main.py
#         └── utils.py
# shop/app/main.py contents:
#   from app import utils
#   print(utils.total([3000, 1500]))
# shop/app/utils.py contents:
#   def total(prices):
#       return sum(prices)
cd shop
touch app/__init__.py
python3 app/main.py`,hints:[`When you run a file by its path, think about which folder Python searches first for modules to import.`,`Running a file by its path makes the folder containing it (app) the first module search location. For from app import utils to succeed, the folder that contains the app folder must be a search location.`],explanation:`When you run a file by its path, as in python3 app/main.py, Python uses the app folder, where main.py lives, as the first module search location (sys.path[0]). So from app import utils looks for app again inside the app folder and raises ModuleNotFoundError. Changing line 14 to python3 -m app.main makes the current directory, shop, a search location, so utils inside the app package is found and 4500 is printed. The __init__.py on line 13 only marks the folder as a package and does not change the search location, and moving into shop on line 12 is also correct. If code an AI made has imports that start with a package name inside the project, such as from app import ..., check whether the README's run command uses the python -m form.`,choice_feedback:{12:`Did you think you need to move into the app folder to run it?`,13:`Did you think __init__.py is missing or wrong, so app is not recognized as a package?`}},"sh-python-04@v1":{title:`Passing a full name as one argument`,prompt:`greet.py prints the command-line arguments it receives as a list. Select all commands that, placed in the blank, pass Kim Mina as a single argument and print ['Kim Mina'].`,code:`# ~/app/  ← current directory
# └── greet.py
# greet.py contents:
#   import sys
#   print(sys.argv[1:])
____`,hints:[`For each option, write down how the shell splits words at spaces, and count how many words remain after the first word following python3 (the file name).`,`A space inside quotes or right after \\ does not split words. The quotes and the \\ themselves are not passed to the program.`],explanation:`The shell splits a command at spaces, runs the first word as the program and passes the rest as arguments; in Python, sys.argv[1:] holds those arguments. In "Kim Mina", the quotes bind the space so it becomes the single argument Kim Mina, and in Kim\\ Mina, the \\ turns the space right after it into an ordinary character, so it is also one argument. The shell handles the quotes and the \\ and removes them, so only Kim Mina reaches the program. Writing it without quotes or quoting the two words separately gives two arguments, ['Kim', 'Mina'], and quoting the whole command makes the file name "greet.py Kim Mina", which cannot be found. If an AI included quotes, as in python3 run.py --name "Kim Mina", type them exactly as given.`,option_explanations:[`The quotes bind the space into the single argument Kim Mina, and the shell removes them, so ['Kim Mina'] is printed.`,`Without quotes, the words split at the space, giving two arguments, ['Kim', 'Mina'].`,`Each word is quoted separately, so there are still two arguments and ['Kim', 'Mina'] is printed.`,`Quoting the file name and arguments together makes python3 look for a file named greet.py Kim Mina, which does not exist.`,`The \\ turns the space after it into an ordinary character and disappears, so Kim Mina is passed as one argument.`]},"sh-path-06@v1":{title:`After three cd commands`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/  ← current directory
# ├── docs/
# └── shop/
#     └── reports/
cd shop/reports
cd ~/docs
cd -
pwd`,hints:[`Write down where you are after each of the three cd commands, and also think about whether the last move command prints anything.`,`The - in cd - means the previous location, not the parent folder. This command prints the path it moved to.`],explanation:`cd - returns not to the folder above but to the folder you were in just before, and prints the path it moved to on one line. So the path shown by cd - and the result of pwd give the same path on two lines. cd .. is the command that goes up to the parent folder. cd - is handy when you work while switching back and forth between two folders.`,choice_feedback:{"/home/mina/docs":`Did you think cd - does nothing?`,"/home/mina\n/home/mina":`Did you think cd - goes up to the parent of the current folder?`,"/home/mina/shop\n/home/mina/shop":`Did you think cd - returns to the parent of the folder you first entered?`}},"sh-path-07@v1":{title:`Getting from temp to shop`,prompt:`The current directory is the temp folder. Select all commands that, placed in the blank, move into the shop folder so that the final pwd prints /home/mina/shop.`,code:`# ~/
# ├── shop/
# └── temp/  ← current directory
____
pwd`,hints:[`For each option, first decide whether the shell turns ~ or $HOME into the real path.`,`~ expands only outside quotes. Variables expand inside double quotes but stay literal inside single quotes.`],explanation:`~ expands to the home folder only when it is outside quotes. cd "~/shop" looks for a folder literally named ~ and fails. Variables expand inside double quotes, so "$HOME/shop" works, but $HOME inside single quotes stays literal, so that one fails. /home/mina/shop is a full path written from the top. If you wrapped a path from an AI in quotes and got "No such file or directory", check whether ~ ended up inside the quotes.`,option_explanations:[`~ expands to home only outside quotes, so it looks for a folder named ~, fails, and prints /home/mina/temp.`,`An unquoted ~ expands to the home folder /home/mina, so it reaches shop even from temp.`,`Variables expand inside double quotes too, so $HOME becomes /home/mina and it moves into shop.`,`$HOME inside single quotes stays literal, so it looks for $HOME/shop, fails, and prints /home/mina/temp.`,`It is a full path written from the top-level /, so it moves straight into shop even when run from temp.`]},"sh-words-05@v1":{title:`Braces with mkdir and echo`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
mkdir -p src/{api,web}
ls src
echo "src/{api,web}"`,hints:[`Compare whether the braces are inside quotes on the mkdir line and on the echo line.`,`The shell expands a comma-separated list inside braces into several words. It does not expand inside quotes.`],explanation:`Before running the command, the shell expands src/{api,web} into two words, src/api and src/web. So mkdir creates two folders, and ls src shows api and web. Inside quotes there is no expansion, so echo prints the text as is. If an AI gives you a command like mkdir -p a/{b,c}, it creates several folders; wrapping it in quotes would instead create a single folder whose name contains the braces.`,choice_feedback:{"{api,web}\nsrc/{api,web}":`Did you think the braces go into the folder name literally?`,"api  web\nsrc/api src/web":`Did you think braces expand inside quotes too?`,"{api,web}\nsrc/api src/web":`Did you think braces expand only when quoted?`}},"sh-words-06@v1":{title:`An error inside a for loop`,prompt:`You tried to print every .txt file in the folder with a loop an AI gave you. c.txt printed fine, but a b.txt produced two "No such file or directory" errors. Choose the line to fix.`,code:`# ~/docs/  ← current directory
# ├── a b.txt
# └── c.txt
# a b.txt contents:
#   first
# c.txt contents:
#   second
for f in *.txt; do
  echo "== $f"
  cat $f
done`,hints:[`If one file produced two error lines, think about how many files the command took it to be.`,`An unquoted variable is split at spaces after its value is substituted.`],explanation:`*.txt expands to the file names as they are, so f correctly receives "a b.txt" as one value. The problem is line 10. An unquoted $f is split again at the space after its value is substituted, so cat looks for two files, a and b.txt. Changing it to cat "$f" passes it as one name. It is always safest to wrap variables holding file names in double quotes.`,choice_feedback:{8:`Did you think *.txt splits a name containing a space into two?`,9:`Did you think the echo line causes the error while looking for the file?`,11:`Did you think the error comes from the done line that ends the loop?`}},"sh-files-05@v1":{title:`Copying the src folder`,prompt:`You want to leave src as it is and create a new backup folder containing all the files in src. Select all commands that, placed in the blank, do that.`,code:`# ~/app/  ← current directory
# └── src/
#     ├── a.txt
#     └── b.txt
____
ls
ls backup`,hints:[`For each command, judge separately whether src remains and whether a backup folder is created.`,`Copying a folder with cp requires -r. When copying several files, the destination must be an existing folder.`],explanation:`cp -r copies a folder whole, including the files inside, so backup is newly created. Creating the folder with mkdir first and then copying the files gives the same result. cp without -r cannot copy a folder, and mv moves src itself and renames it, so src disappears. cp -r src/* backup copies two files, so the destination folder must already exist, but backup does not, so it fails.`,option_explanations:[`mkdir creates backup first, then a.txt and b.txt from src are copied into it, so src also stays.`,`cp without -r cannot copy a folder, so backup is not created and ls backup also fails.`,`mv renames src itself to backup, so backup has the files but src disappears.`,`cp -r copies the folder whole with its files, and creates backup under that name if it does not exist.`,`Copying two files, a.txt and b.txt, needs an existing destination folder, but backup does not exist, so it fails.`]},"sh-files-06@v1":{title:`Merging two log folders`,prompt:`You want to move all files in old_logs into the logs folder and then remove the old_logs folder. today.txt, which is already in logs, must remain too. Select all commands that, placed in the blank, do that.`,code:`# ~/app/  ← current directory
# ├── logs/
# │   └── today.txt
# └── old_logs/
#     └── jan.txt
____
ls
ls logs`,hints:[`Picture what the logs and old_logs folders look like after each command.`,`If the target of mv is an existing folder, mv moves into it instead of renaming. rmdir deletes only empty folders.`],explanation:`mv old_logs/* logs/ moves only the files inside into logs, and the now-empty old_logs can be removed with rmdir. Copying with cp and then deleting with rm -r gives the same result. mv old_logs logs does not rename because logs already exists; it moves the whole folder into logs, creating logs/old_logs. Running rm -r logs first makes today.txt disappear. If an AI leads with rm -r while merging folders, check first what will be deleted.`,option_explanations:[`logs already exists, so instead of renaming, the whole folder moves into logs and becomes logs/old_logs.`,`jan.txt moves into logs and rmdir removes the empty old_logs, so logs keeps jan.txt and today.txt.`,`jan.txt moves into logs, but the empty old_logs folder is left behind.`,`rm -r logs deletes today.txt too, then old_logs is renamed to logs, leaving only jan.txt.`,`jan.txt is copied into logs and old_logs is deleted whole, so as with a move, jan.txt and today.txt remain.`]},"sh-redirect-05@v1":{title:`Logging with tee`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
echo "Started" | tee log.txt
echo "Finished" | tee -a log.txt
echo "---"
cat log.txt`,choices:[`---
Started
Finished`,`Started
Finished
---
Started
Finished`,`Started
Finished
---
Finished`,`---
Finished`],answer:`Started
Finished
---
Started
Finished`,hints:[`For the two lines using tee, work out separately whether they show anything on screen and how they write to the file.`,`tee writes to both the screen and a file. -a appends instead of overwriting.`],explanation:`tee shows what it receives on screen as is while also writing it to a file. So the first two lines appear on screen, and since the second was appended with -a (append), log.txt keeps both lines. AIs often suggest this when you want to watch a long command's output and keep a record at the same time. Without -a, tee overwrites the file like >.`,choice_feedback:{"---\n시작\n완료":`Did you think tee writes only to the file, like >, and shows nothing on screen?`,"시작\n완료\n---\n완료":`Did you think tee overwrites the file even with -a?`,"---\n완료":`Did you think tee does not write to the screen and the second tee overwrites the file?`}},"sh-redirect-06@v1":{title:`Output meant for one file`,prompt:`You tried to collect normal output and errors in a single file, all.txt. But the error still appears on screen, and all.txt contains only the first line. Choose the line to fix so the error goes into the file too.`,code:`# ~/app/  ← current directory
# └── a.txt
# a.txt contents:
#   line one
cat a.txt missing.txt 2>&1 > all.txt
echo "Saved" > done.txt
cat all.txt`,hints:[`Follow the redirections one at a time from the left to see where normal output and errors each go.`,`2>&1 sends errors to wherever standard output points at that moment.`],explanation:`Redirections are applied in order from the left. On line 5, 2>&1 sends errors to where standard output points at that moment, the screen, and then > all.txt moves only standard output to the file. So the error stays on screen. Reordering it to > all.txt 2>&1 first moves standard output to the file and then sends errors to the same place, so both go into the file. When an AI gives you 2>&1, copy its position exactly too.`,choice_feedback:{6:`Did you think the line writing to done.txt displays the previous command's error on screen?`,7:`Did you think the last cat shows the error on screen as well?`}},"sh-chain-05@v1":{title:`Two file checks`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
# └── a.txt
# a.txt contents:
#   data
cat a.txt > /dev/null &&
  echo "found" || echo "missing"
cat b.txt 2> /dev/null &&
  echo "found" || echo "missing"`,choices:[`found
found`,`found
missing`,`missing
missing`,`found
missing
missing`],answer:`found
missing`,hints:[`First decide whether the cat on each line succeeds, then follow whether it continues to && or ||.`,`&& runs what follows when the previous command succeeds, and || when it fails. Output sent to /dev/null does not appear on screen.`],explanation:`A && B || C usually runs B if A succeeds and C if it fails. However, || looks at the result of everything just before it, so even if A succeeds, C also runs if B fails. a.txt exists, so the first line prints "found", and b.txt does not, so cat fails and the second line prints "missing". /dev/null is a place that discards whatever it receives, so neither the file contents nor the error appears on screen. AIs often use this form in one-line commands that check whether something is installed.`,choice_feedback:{"있음\n있음":`Did you think discarding output to /dev/null turns a failure into a success?`,"없음\n없음":`Did you think sending output to /dev/null makes the command count as failed?`,"있음\n없음\n없음":`Did you think the command after || runs regardless of the previous result?`}},"sh-chain-06@v1":{title:`Deploy only if the check passes`,prompt:`check.py exits with exit code 1 when the check fails. Select all commands that, placed in the blank, do not run deploy.py now that the check has failed, printing only "Check failed".`,code:`# ~/app/  ← current directory
# ├── check.py
# └── deploy.py
# check.py contents:
#   import sys
#   print("Check failed")
#   sys.exit(1)
# deploy.py contents:
#   print("Deployed")
____`,hints:[`For each connector, work out whether it runs the next command when the previous one succeeds or when it fails.`,`&& runs what follows only on success, || only on failure, and ; always. | passes the previous output to the next program.`],explanation:`&& runs the next command only if the previous one succeeded (exit code 0), and an if statement decides the same way. ; runs the next command regardless of success or failure. ||, on the other hand, runs it on failure, so in this situation the deploy runs. | runs both programs at the same time and passes the previous output to the next one, so deploy.py runs and "Check failed" does not appear on screen. Use && before hard-to-undo tasks such as deploying.`,option_explanations:[`; runs the next command regardless of the result, so Deployed appears after Check failed.`,`if decides by the command's success or failure, so after a check ending with code 1 it skips deploy.py in then.`,`&& runs the next command only on success (exit code 0), so the deploy is skipped after a check ending with 1.`,`|| runs the next command when the previous one fails, so Deployed appears after Check failed.`,`| runs both programs together and passes Check failed into deploy.py, so only Deployed appears on screen.`]},"sh-env-05@v1":{title:`A variable placed before a command`,prompt:`show.py reads the environment variable MODE and prints it, or prints "missing" if it is not set. Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
# └── show.py
# show.py contents:
#   import os
#   print(os.environ.get("MODE", "missing"))
MODE=dev python3 show.py
python3 show.py
echo "MODE=$MODE"`,choices:[`dev
missing
MODE=`,`dev
dev
MODE=dev`,`missing
missing
MODE=`,`dev
missing
MODE=dev`],answer:`dev
missing
MODE=`,hints:[`Think about how long the value on the line with MODE=dev lasts.`,`A variable placed before a command is passed only while that command runs.`],explanation:`A variable placed before a command, as in MODE=dev python3 show.py, is passed as an environment variable to that one command only, and then it is gone. So the next python3 show.py prints "missing", and the shell's $MODE is empty too. To keep using it, run export MODE=dev first. The form an AI gives you, such as PORT=3000 npm start, is exactly this one-time setting.`,choice_feedback:{"dev\ndev\nMODE=dev":`Did you think a variable placed before a command stays for later commands?`,"없음\n없음\nMODE=":`Did you think a variable placed before a command is not passed to the program without export?`,"dev\n없음\nMODE=dev":`Did you think it is passed to the program only once but stays behind as a shell variable?`}},"sh-env-06@v1":{title:`Writing a default for PORT`,prompt:`You want to use 8000 when PORT is empty and its value otherwise. Select all expressions that, placed in both blanks, print "Port: 8000" and then "Port: 3000".`,code:`# ~/app/  ← current directory
PORT=
echo "Port: ____"
PORT=3000
echo "Port: ____"`,hints:[`First distinguish whether PORT is unset or set to an empty value at the first echo.`,`:- and := use the default even when the variable is empty. A - without a colon uses it only when the variable does not exist at all.`],explanation:"${PORT:-8000} uses 8000 if PORT is unset or empty, and its value otherwise. ${PORT:=8000} uses the same value and also stores 8000 in the empty PORT. ${PORT-8000}, without a colon, uses the default only when the variable does not exist at all, so with an empty value it stays empty. ${PORT:+8000} is the opposite form, replacing a value with 8000 when one exists, and $PORT:-8000 without braces just appends text after the variable. You often see these forms in scripts that give environment variables a default.",option_explanations:[`It stores 8000 in the empty PORT and expands to that value, and when PORT is 3000 it uses that value as is.`,`Without the colon, the default applies only when the variable is unset, so for the empty PORT nothing follows Port:.`,`It uses 8000 when PORT is unset or empty and the value otherwise, so 8000 and then 3000 are printed.`,`Without braces, the text :-8000 is just appended after $PORT, giving Port: :-8000 and Port: 3000:-8000.`,`:+ is the opposite form that switches to 8000 when a value exists, so you get an empty value first, then 8000.`]},"sh-script-05@v1":{title:`A script that takes arguments`,prompt:`Choose the output of running the command below.`,code:`# ~/tools/  ← current directory
# └── args.sh
# args.sh contents:
#   echo "Count: $#"
#   for a in "$@"; do echo "[$a]"; done
bash args.sh "Kim Mina" 30`,choices:[`Count: 2
[Kim Mina]
[30]`,`Count: 3
[Kim]
[Mina]
[30]`,`Count: 2
[Kim Mina 30]`,`Count: 1
[Kim Mina 30]`],answer:`Count: 2
[Kim Mina]
[30]`,hints:[`First count how many arguments the bash line passes to the script.`,`A quoted value is one argument even if it contains spaces. "$@" expands each argument exactly as it was split.`],explanation:`The quoted "Kim Mina" is passed as one argument, so $# (the number of arguments) is 2. "$@" expands the arguments one by one exactly as they were split, so the loop runs twice. Writing $@ without double quotes splits them again at spaces, so the loop would run three times. When you pass arguments to a script an AI made, quote values that contain spaces.`,choice_feedback:{"개수: 3\n[Kim]\n[Mina]\n[30]":`Did you think a value containing a space is split into separate arguments even when quoted?`,"개수: 2\n[Kim Mina 30]":`Did you think "$@" joins all the arguments into one chunk?`,"개수: 1\n[Kim Mina 30]":`Did you think several arguments reach the script merged into one?`}},"sh-script-06@v1":{title:`A build that hides its failure`,prompt:`Even when the first line of build.sh fails, it keeps going all the way to "Deploy". Without changing build.sh, you want the script to stop right away when its first line fails, so that "Deploy" is not printed either. Select all ways of running it that, placed in the blank, do that.`,code:`# ~/tools/  ← current directory
# └── build.sh
# build.sh contents:
#   cat missing.txt
#   echo "Build done"
____`,choices:[`bash build.sh && echo "Deploy"`,`bash build.sh ; echo "Deploy"`,`bash -e build.sh ; echo "Deploy"`,`bash -e build.sh && echo "Deploy"`,`set -e; bash build.sh && echo "Deploy"`],hints:[`First think about what the exit code of build.sh is when you run it without options. What is its last line?`,`A script's exit code is the result of its last command. -e stops at the moment of failure, and ; and && treat that result differently.`],explanation:`A script's exit code is the result of its last command. So when you run it without options, even though the first line fails, the last echo succeeds, the script ends in success, and "Deploy" is printed. bash -e stops the script the moment a command fails and ends it as a failure, so the "Deploy" after && does not run either. With the same -e, chaining with ; prints "Deploy" regardless of the failure. Running set -e in the current shell does not apply to a newly launched script. That is why scripts an AI writes often have set -e at the top.`,option_explanations:[`The script's exit code is the result of the last echo, so it ends in success and prints Build done and Deploy.`,`Without options, Build done appears even though the first line fails, and ; always runs the next, so Deploy appears.`,`-e stops the script at the first line, but ; runs the next command regardless, so Deploy appears.`,`-e stops the script the moment cat fails and ends it as a failure, so the Deploy after && does not run either.`,`set -e in the current shell does not apply to the newly launched script, so Build done and Deploy both appear.`]},"sh-python-05@v1":{title:`Output sent to a file`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
# └── run.py
# run.py contents:
#   import sys
#   print("Result")
#   print("Warning", file=sys.stderr)
python3 run.py > out.txt
echo "---"
cat out.txt`,choices:[`---
Result
Warning`,`Result
Warning
---`,`---
Result`,`Warning
---
Result`],answer:`Warning
---
Result`,hints:[`Work out separately where each of the two print lines writes, and which of them > moves to the file.`,`> moves only standard output. Standard error appears on screen unless you redirect it separately.`],explanation:`print writes to standard output by default, and to standard error when given file=sys.stderr. > sends only standard output to the file, so "Warning" still appears on screen while "Result" goes into out.txt. So if text remains on screen after you saved output to a file, it is usually standard error. Python's error messages (Traceback) also go to standard error.`,choice_feedback:{"---\n정상 출력\n경고 출력":`Did you think > moves everything the program prints into the file?`,"정상 출력\n경고 출력\n---":`Did you think the output does not go to the file even with >, and everything appears on screen?`,"---\n정상 출력":`Did you think text written with file=sys.stderr appears nowhere?`}},"sh-python-06@v1":{title:`One run inside a virtual environment`,prompt:`You want to run check.py with the python of .venv, the virtual environment for the app folder, and then return the terminal to its original Python state. check.py prints the location of the Python environment in use. Use all four lines below and arrange them in order.`,code:`# ~/app/  ← current directory
# └── check.py
# check.py contents:
#   import sys
#   print(sys.prefix)`,hints:[`Some lines succeed only after another line has finished. Think about when the activate file comes into existence.`,`venv creates the environment, activate turns it on in the current shell, and deactivate turns it off. While it is on, python points to that environment.`],explanation:`First create the virtual environment with python3 -m venv .venv, then turn it on with source .venv/bin/activate so the current shell's python points to it. Running python check.py next prints the location of .venv, and deactivate turns the environment off. Running python before turning it on or after turning it off either uses the system Python or fails because there is no command named python. When an AI gives you a package install command, also check first that the virtual environment is on.`},"sh-text-01@v1":{title:`Searching app.log with line numbers`,prompt:`Choose the output of running the command below.`,code:`# ~/app/  ← current directory
# └── app.log
# app.log contents:
#   INFO started
#   ERROR connection failed
#   INFO retrying
#   ERROR timed out
grep -n ERROR app.log`,choices:[`ERROR connection failed
ERROR timed out`,`1:ERROR connection failed
3:ERROR timed out`,`2:ERROR connection failed
4:ERROR timed out`,`2:ERROR connection failed`],answer:`2:ERROR connection failed
4:ERROR timed out`,hints:[`Count from the top which lines of the file contain ERROR.`,`grep shows every matching line. -n adds line numbers in front, counting from 1.`],explanation:`grep shows every line containing the pattern, and with -n it adds the file's line number at the start. Line numbers count from 1. Knowing which line of a long log an error is on lets you look at the lines around it to find the cause.`,choice_feedback:{"ERROR 연결 실패\nERROR 시간 초과":`Did you think -n is an option that does not change what the output looks like?`,"1:ERROR 연결 실패\n3:ERROR 시간 초과":`Did you think line numbers count from 0?`,"2:ERROR 연결 실패":`Did you think grep shows only the first line it finds?`}},"sh-text-02@v1":{title:`The tail end of a long log`,prompt:`Choose the output of running the command below.`,code:`# ~/app/  ← current directory
# └── app.log
# app.log contents:
#   INFO started
#   ERROR connection failed
#   INFO retrying
#   ERROR timed out
tail -n 2 app.log | head -n 1`,choices:[`ERROR timed out`,`INFO started`,`INFO retrying
ERROR timed out`,`INFO retrying`],answer:`INFO retrying`,hints:[`First write down the two lines tail outputs, then imagine only those two lines being passed to head.`,`The command after a pipe receives only the lines the previous command output.`],explanation:`tail -n 2 outputs the last two lines of the file, "INFO retrying" and "ERROR timed out". head -n 1 receives those two lines and keeps only the first, so "INFO retrying" is printed. The command after a pipe receives only the lines the previous command output, not the original file. With long logs, you often start from the end with tail.`,choice_feedback:{"ERROR 시간 초과":`Did you think head shows the last of the lines it receives?`,"INFO 시작":`Did you think head shows the first line of the original file before the pipe?`,"INFO 재시도\nERROR 시간 초과":`Did you think head -n 1 does not drop the lines after the first?`}},"sh-text-03@v1":{title:`Summarizing error types`,prompt:`After the first line, which collects the ERROR lines from app.log, you want to chain the four lines below to see only the first two distinct errors in name order and also save them in top.txt. Use all four lines and arrange them in order. A | at the end of a line passes the output to the next line.`,code:`# ~/app/  ← current directory
# └── app.log
# app.log contents:
#   ERROR timeout
#   INFO start
#   ERROR auth
#   ERROR disk
#   ERROR auth
grep ERROR app.log |`,hints:[`Think about whether the two ERROR auth lines are next to each other when they reach uniq.`,`uniq merges only identical lines that are adjacent. head must come after duplicates are removed to count distinct types.`],explanation:`uniq removes only lines identical to the line right above them. So if identical lines are far apart, sort must first bring them together. Chaining sort, uniq and head -n 2 in that order leaves only ERROR auth and ERROR disk, and the final tee writes to both the screen and top.txt. Using uniq first does not remove the separated ERROR auth lines, so after sorting both lines are ERROR auth. This combination is often used to pick out which errors appear in a log.`},"sh-text-04@v1":{title:`Finding the largest amount`,prompt:`You tried to find the largest amount in sales.csv, but got 900. The largest amount is 10000. Choose the line to fix.`,code:`# ~/app/  ← current directory
# └── sales.csv
# sales.csv contents:
#   kim,900
#   lee,10000
#   park,2500
#   choi,100
cut -d, -f2 sales.csv > amounts.txt
sort amounts.txt > sorted.txt
tail -n 1 sorted.txt`,hints:[`Write down the order in which the values went into sorted.txt.`,`sort without options treats numbers as text and compares them from the first character.`],explanation:`sort without options sorts in text order, so 100 and 10000, whose first character is 1, come first, and 900, which starts with 9, comes last. So tail -n 1 shows 900. Changing it to sort -n sorts by numeric value, making the last line 10000. cut -d, -f2 extracts the second comma-separated field, and tail correctly takes the last line of the sorted output. If sorting a column of numbers with sort gives a strange order, check for -n.`,choice_feedback:{8:`Did you think cut extracts only the first line's amount, leaving just 900?`,10:`Did you think you need head instead of tail to take the first line?`}},"sh-errors-01@v1":{title:`After mistyping python3`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
# └── app.py
pyhton3 app.py
echo $?`,hints:[`First think about whether the shell can find a program called pyhton3.`,`When the shell cannot find a program, it reports the error itself and sets a dedicated non-1 exit code for command not found.`],explanation:`command not found means the shell could not find a program by that name. The exit code in this case is 127. app.py was never even touched, so this is not a Python error. If a command an AI gave you ends with command not found, first check the name for typos and whether the program is installed.`,choice_feedback:{"bash: pyhton3: command not found\n1":`Did you think a failed command's exit code is always 1?`,"bash: pyhton3: command not found\n0":`Did you think the command ended in success because it printed an error sentence?`,"python3: can't open file 'app.py'\n1":`Did you think a typo in the command name makes python3 report that it cannot open app.py?`}},"sh-errors-02@v1":{title:`Calculating a payment total`,prompt:`Choose the last line of the output shown on screen when you run app.py.`,code:`# ~/app/  ← current directory
# └── app.py
# app.py contents:
#   price = "3000"
#   total = price + 500
#   print(total)
python3 app.py`,hints:[`First decide whether the value in price is a number or a string.`,`The last line of a Traceback gives the error type and reason. A string and a number cannot be added directly with +.`],explanation:`Python's error report (Traceback) shows from the top where execution passed through, and writes the error type and reason on its last line. price is a string written in quotes, so it cannot be added to the number 500, and a TypeError occurs. Even when the error is long, read the last line first, then check where it happened from the line number and code line above it. When you ask an AI for help, pasting this last line too helps find the cause quickly.`,choice_feedback:{"ValueError: invalid literal for int() with base 10: '3000'":`Did you think adding a string and a number gives a ValueError from a failed int conversion?`,3500:`Did you think a string that looks like a number is added as a number?`,"NameError: name 'total' is not defined":`Did you think the next line still runs after the error, so print cannot find total?`}},"sh-errors-03@v1":{title:`A run that printed two errors`,prompt:`You tried to run summary.py in the reports folder, but first got "bash: cd: reprots: No such file or directory" and then "python3: can't open file '/home/mina/summary.py'". Choose the line to fix.`,code:`# ~/  ← current directory
# └── reports/
#     └── summary.py
# reports/summary.py contents:
#   print("Summary done")
cd reprots
python3 summary.py
echo "End"`,hints:[`Following the order in which the errors appeared, trace where each line ran.`,`If an earlier command fails to change state, later commands still run in the unchanged original state and can fail as a result.`],explanation:`When there are several errors, start with the very first one. The folder name on line 6 has a typo, so cd failed and the location stayed in the home folder, so python3 on line 7 could not find summary.py. The second error is just a consequence of the first. Changing line 6 to cd reports prints "Summary done". When you show errors to an AI, include the topmost error too.`,choice_feedback:{7:`Did you think the line of the last error shown is the cause?`,8:`Did you think the line printing End caused the error?`}},"sh-errors-04@v1":{title:`Comparing exit codes`,prompt:`ok.log contains only INFO lines. Select all commands that, placed in the blank, show just the number 1 on a single line.`,code:`# ~/app/  ← current directory
# └── ok.log
# ok.log contents:
#   INFO started
____
echo $?`,hints:[`First judge whether each command succeeded and, if it failed, why. Which is it for a grep that finds no matching line?`,`Discarding output to /dev/null does not change the exit code. The exit code when a command cannot be found is not 1.`],explanation:`When grep finds no matching line, it ends with exit code 1 without any error message. That is why a command chained after it with && can silently fail to run. cat missing.txt ends with 1 because the file does not exist, and only the error message was sent to /dev/null, so the exit code is unchanged. cat ok.log with its output discarded and grep INFO, which found a match, both succeed (0). A typo in the program name gives 127.`,option_explanations:[`Only the output was discarded to /dev/null; reading the file succeeded, so the exit code is 0.`,`Nothing appears on screen, but the INFO line was found, so the exit code is 0.`,`ok.log has no ERROR line, so grep ends with exit code 1 without any error message.`,`The program name pyhton3 has a typo, so the command cannot be found and the exit code is 127.`,`The file is missing, so cat ends with 1; only the error message went to /dev/null, so the code is unchanged.`]},"sh-find-01@v1":{title:`Python files in a project`,prompt:`Choose the output of running the command below. sort arranges the results in name order.`,code:`# ~/app/  ← current directory
# ├── main.py
# ├── notes.txt
# └── lib/
#     └── util.py
find . -name "*.py" | sort`,hints:[`Think about whether find looks only in the current folder or in the folders below it too.`,`find searches the folders below as well and prints paths that start with the starting location.`],explanation:`find searches everything from the given location (.) down through the folders below it and shows the matching entries with their paths. So util.py inside the lib folder also appears, as ./lib/util.py. Wrapping *.py in quotes keeps the shell from expanding it first, so find receives it as a name pattern. find's output order is not fixed, so sort it with sort when comparing.`,choice_feedback:{"./main.py":`Did you think find searches only the current folder?`,"main.py\nutil.py":`Did you think find prints only file names?`,"./lib/util.py\n./main.py\n./notes.txt":`Did you think every file appears even when -name is given?`}},"sh-find-02@v1":{title:`Finding with -type d`,prompt:`Choose the output of running the command below. sort arranges the results in name order.`,code:`# ~/app/  ← current directory
# ├── main.py
# └── lib/
#     └── util.py
find . -type d | sort`,hints:[`Think about whether -type d picks files or folders, and whether the starting location . is also a candidate.`,`find also checks the starting location itself. d is the first letter of directory.`],explanation:`-type d picks only folders (directories), and -type f only files. find includes the starting location itself among the candidates, so ., meaning the current folder, also appears as a folder. So two lines, . and ./lib, are printed.`,choice_feedback:{"./lib":`Did you think the starting location itself does not appear in the results?`,"./lib\n./lib/util.py":`Did you think -type d finds subfolders and shows them along with the files inside?`,".\n./lib\n./main.py":`Did you think -type d shows the starting folder and the entries directly under it, of any type?`}},"sh-find-03@v1":{title:`Deleting only the log files`,prompt:`You want to delete every .log file in the logs folder and the folders below it, but keep the .txt files. Select all commands that, placed in the blank, do that.`,code:`# ~/app/  ← current directory
# └── logs/
#     ├── a.log
#     ├── keep.txt
#     └── old/
#         └── b.log
____
find . -type f | sort`,hints:[`For each command, check whether b.log inside the old folder is deleted too and whether keep.txt remains.`,`* expands only directly inside that folder. find searches the folders below as well.`],explanation:`find searches the folders below as well, so b.log inside old is also a target. Deleting directly with -delete or passing the found files to rm with -exec rm {} + gives the same result. The * in rm logs/*.log expands only directly inside logs, so b.log remains. rm -r logs deletes the whole folder, so keep.txt disappears too. Before running a delete command, run find alone without -delete first to check the targets.`,option_explanations:[`find also finds b.log inside old, and {} becomes each found path passed to rm, so only keep.txt remains.`,`* expands only directly inside logs and deletes just a.log, so b.log inside old remains.`,`find searches the folders below, and -delete removes the a.log and b.log it found, so only keep.txt remains.`,`It deletes the files matching -name, so keep.txt is deleted while a.log and b.log remain.`,`It deletes logs as a whole folder, keep.txt included, so find prints nothing.`]},"sh-find-04@v1":{title:`Only one file was found`,prompt:`You tried to check the folders and then the .txt files under docs, but only one .txt file, notes.txt, appeared. Choose the line to fix.`,code:`# ~/docs/  ← current directory
# ├── notes.txt
# └── old/
#     └── jan.txt
find . -type d | sort
find . -name *.txt | sort
ls`,hints:[`Think about what value find actually receives after -name, and what the shell does first.`,`An unquoted * is expanded by the shell into names in the current folder before the command runs.`],explanation:`An unquoted *.txt is expanded first by the shell, in the current folder, before find runs. The only .txt in the current folder is notes.txt, so the command becomes find . -name notes.txt, and jan.txt inside old is not found because its name is different. Wrapping it as "*.txt" passes the pattern to find as is. This mistake is hard to spot because it does not show up when no file in the current folder matches.`,choice_feedback:{5:`Did you think the folder-search line ran first, so files could not be found?`,7:`Did you think ls trimmed find's results?`}},"sh-subst-01@v1":{title:`A value stored in a variable`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
# └── date.txt
# date.txt contents:
#   2026-11-09
day=$(cat date.txt)
echo "Date: $day"`,choices:[`Date: cat date.txt`,`Date: $(cat date.txt)`,`Date: 2026-11-09`,`Date: date.txt`],answer:`Date: 2026-11-09`,hints:[`First think about what the command inside $( ) prints.`,`$(command) is replaced with that command's output.`],explanation:`$(command) is replaced with the output of running the command inside it. So day gets the file contents, 2026-11-09. AIs often use this form to store a command's result in a variable for use in the next command.`,choice_feedback:{"기준일: cat date.txt":`Did you think the text inside $( ) becomes the value as is?`,"기준일: $(cat date.txt)":`Did you think day stores the literal text $(cat date.txt)?`,"기준일: date.txt":`Did you think $(cat date.txt) returns the file name?`}},"sh-subst-02@v1":{title:`Two kinds of quotes`,prompt:`Choose the output of running the commands below in order.`,code:`# ~/app/  ← current directory
echo "Location: $(pwd)"
echo 'Location: $(pwd)'`,choices:[`Location: /home/mina/app
Location: $(pwd)`,`Location: /home/mina/app
Location: /home/mina/app`,`Location: $(pwd)
Location: $(pwd)`,`Location: $(pwd)
Location: /home/mina/app`],answer:`Location: /home/mina/app
Location: $(pwd)`,hints:[`The only difference between the two lines is the kind of quotes. Think about which one runs $( ).`,`Inside single quotes, everything is literal.`],explanation:`Inside double quotes, $(command) and variables expand, while inside single quotes everything is literal. So in the first line $(pwd) is replaced with the current directory, and the second line prints the text $(pwd) as is.`,choice_feedback:{"위치: /home/mina/app\n위치: /home/mina/app":`Did you think $( ) runs inside single quotes too?`,"위치: $(pwd)\n위치: $(pwd)":`Did you think $( ) does not run inside any quotes?`,"위치: $(pwd)\n위치: /home/mina/app":`Did you think $( ) runs inside single quotes but not inside double quotes?`}},"sh-subst-03@v1":{title:`Printing several files' contents`,prompt:`You want to print the contents of a.txt and b.txt in turn. Select all commands that, placed in the blank, print "alpha" and then "beta".`,code:`# ~/app/  ← current directory
# ├── a.txt
# └── b.txt
# a.txt contents:
#   alpha
# b.txt contents:
#   beta
____`,hints:[`For each option, distinguish whether cat receives the file names as arguments or receives text as input.`,`A pipe passes the previous output to the next command's standard input. xargs turns that input into arguments for the next command.`],explanation:`cat prints the contents of the files it receives as arguments. $(ls *.txt) expands the file names into arguments, xargs passes the previous command's output as arguments to the next command, and the shell itself expands *.txt. All three are the same as cat a.txt b.txt. Piping straight into cat makes cat receive the file-name text as input and print it as is, without opening any file. Remember that a pipe passes "content", while arguments say "what to process". If names contain spaces, $(ls ...) and xargs split them, so cat *.txt is the safest.`,option_explanations:[`cat just prints the file-name text it receives through the pipe without opening files, so a.txt and b.txt appear.`,`$(ls *.txt) expands to a.txt b.txt as cat's arguments, like cat a.txt b.txt, so alpha and beta appear.`,`cat receives the name text from echo as input and prints it as is, so a single line a.txt b.txt appears.`,`xargs turns ls's output into cat's arguments, the same as cat a.txt b.txt, so alpha and beta appear.`,`The shell expands *.txt to a.txt b.txt itself, and cat prints the files in turn, so alpha and beta appear.`]},"sh-subst-04@v1":{title:`An empty report`,prompt:`You wanted the error message to be saved in out/report.txt even when the command fails. But the error appeared on screen, and the report contains only "Result:". Choose the line to fix.`,code:`# ~/app/  ← current directory
# └── notes.txt
mkdir -p out
result=$(cat missing.txt)
echo "Result: $result" > out/report.txt
cat out/report.txt`,hints:[`Think separately about why the error message appeared on screen and what value went into the report.`,`$( ) captures only standard output. Standard error still appears on screen.`],explanation:`$(command) captures only standard output. The cat on line 4 fails and writes its error message to standard error, so that message appears on screen and result is empty. Adding 2>&1 inside the $( ) merges errors into standard output so they are stored in the variable too. Line 5 is just writing the stored value into the file. If a variable is empty when a command fails, check whether $( ) is capturing errors as well.`,choice_feedback:{3:`Did you think the line that creates the out folder made the error appear on screen?`,5:`Did you think echo emptied the variable's value?`,6:`Did you think the line printing the report shows the error on screen?`}},"sh-text-05@v2":{title:`Looking up dispatch records`,prompt:`Choose the output of the code below. Each item runs fresh from the starting state shown, and the line numbers are part of the output.`,code:`# ~/dispatch/  ← current directory
# └── dispatch.log
# dispatch.log contents:
#   READY dockA
#   hold dockB
#   ready dockC
#   HOLD dockD
#   READY dockE
#   wait dockF
grep -inv hold dispatch.log | head -n 3`,hints:[`Think separately about which lines each option keeps and which numbers it adds.`,`Check how -i affects the filter applied by -v, and which file -n's numbers are based on.`],explanation:`-i ignores case, and -v keeps the lines that do not contain the pattern. So the second and fourth lines, containing hold and HOLD, are dropped. -n adds the original file's line numbers, not the position among the remaining lines. The head after it takes only the first three lines of that result, so it shows original lines 1, 3 and 5.`,choice_feedback:{"1:READY dockA\n2:ready dockC\n3:READY dockE":`Did you think -n renumbers the filtered result?`,"1:READY dockA\n3:ready dockC\n4:HOLD dockD":`Did you think uppercase HOLD differs from the lowercase pattern even with -i?`,"2:hold dockB\n4:HOLD dockD":`Did you think -v also keeps the lines that contain the pattern?`}},"sh-text-06@v1":{title:`The two largest amounts in order`,prompt:`Select all commands that, placed in the blank, show the two largest amounts, largest first, one per line. Equal amounts are kept as many times as they appear in the rows.`,code:`# ~/billing/  ← current directory
# └── fees.csv
# fees.csv contents:
#   parcelA,8
#   parcelB,90
#   parcelC,27
#   parcelD,110
#   parcelE,90
#   parcelF,4
cut -d, -f2 fees.csv > amounts.txt
____`,hints:[`Distinguish the moment all rows are compared from the moment they are cut down to two lines.`,`The option that compares numerically and the option that reverses the order play different roles.`],explanation:`cut extracts the second field after the comma and writes it to amounts.txt. sort -n sorts by numeric value, and -r sorts in reverse. -nr and -n -r are the same combination of options, so both of those options show 110 and 90. -r alone uses text order, and the top of an ascending sort holds the small values. Picking two lines with head first loses 110, which comes later in the file.`,option_explanations:[`Without -n it is reverse text order, so the two 90 lines, starting with 9, come before 110, which starts with 1.`,`-nr applies -n and -r together, sorting in reverse numeric order, so 110 and 90 come first.`,`-n alone sorts numerically ascending, so the first two lines are the smallest, 4 and 8.`,`head first picks only the leading 8 and 90 and then sorts, so it loses 110 and gives 90 and 8.`,`-n -r is the same option combination as -nr, sorting in reverse numeric order, so 110 and 90 appear.`]},"sh-text-07@v1":{title:`Line numbers in the last handover records`,prompt:`checkpoint.log keeps all records except those on hold. In final.log, you want to keep the PASS rows among the last two rows of those records, with line numbers based on recent.log. Arrange all four pieces so that no temporary marked.log is left behind.`,code:`# ~/handover/  ← current directory
# └── handover.log
# handover.log contents:
#   PASS gateA
#   HOLD gateB
#   FAIL gateC
#   PASS gateD
#   HOLD gateE
#   PASS gateF
grep -v HOLD handover.log > screened.log`,hints:[`Connect each piece's input file with the piece that creates it.`,`Check which intermediate file, rather than the original, the numbering command reads.`],explanation:`screened.log must first be copied to the archive copy so that the next piece has a file to read. The last two lines of that archive are PASS gateD and PASS gateF. grep -n reads recent.log, so the numbers are 1 and 2, not 4 and 6 as in the original. The numbered temporary file is moved to final.log at the end. Each intermediate file can use a different basis for line positions.`},"sh-find-05@v2":{title:`A folder with a .csv name`,prompt:`Choose the output of the code below. box.csv is a folder, not a file.`,code:`# ~/stock/  ← current directory
# └── hub/
#     ├── current.csv
#     ├── note.txt
#     ├── box.csv/
#     │   └── in.csv
#     └── history/
#         └── old.csv
find hub -type f -name "*.csv" | sort`,hints:[`Mark separately which entries match the name and which match the file type.`,`Excluding a folder itself is different from not searching inside that folder.`],explanation:`find searches the folders below hub as well. An entry must satisfy both -type f and -name, so the folder itself is excluded even though its name ends in .csv. in.csv inside that folder is a regular file, so it is included. The output shows paths starting from the starting argument hub, and sort fixes the path order.`,choice_feedback:{"hub/current.csv":`Did you think find checks only the files directly inside the starting folder?`,"hub/box.csv\nhub/box.csv/in.csv\nhub/current.csv\nhub/history/old.csv":`Did you think a folder is included whenever its extension matches, even with -type f?`,"current.csv\nin.csv\nold.csv":`Did you think find prints only file names?`}},"sh-find-06@v1":{title:`Config files after copying and moving`,prompt:`After running the commands above, you want to list, in path order, only the regular .cfg files from storage down through everything below it. Select all commands for the blank. A .cfg folder itself is not listed.`,code:`# ~/configaudit/  ← current directory
# └── storage/
#     ├── ready.cfg
#     ├── queue.cfg
#     ├── labels.cfg/
#     └── archive/
# storage/ready.cfg contents:
#   enabled
# storage/queue.cfg contents:
#   waiting
mkdir -p storage/remote
cp storage/ready.cfg storage/remote/backup.cfg
mv storage/queue.cfg storage/archive/queue.txt
echo "reviewed" > storage/archive/audit.cfg
____`,hints:[`First apply each command's change to the original tree.`,`Check how the search start location, the name condition and the file type condition each affect the list.`],explanation:`The copy adds remote/backup.cfg, and the moved queue file now has the extension .txt, so it is excluded. Together with the new audit.cfg and the original ready.cfg, there are three regular .cfg files. Both the name and type conditions apply, so swapping the order of -type f and -name gives the same result. Starting only from archive misses the other two paths, and without the type condition the labels.cfg folder is included too.`,option_explanations:[`It searches all of storage, listing ready.cfg plus the new audit.cfg and backup.cfg, and -type f drops the labels.cfg folder.`,`Starting only from archive lists just audit.cfg below it and misses ready.cfg and remote/backup.cfg.`,`With no type condition, the labels.cfg folder, whose name ends in .cfg, is included, giving four paths.`,`Both name and type conditions apply, so writing -type f after -name still lists the three regular .cfg files.`,`With no name condition, every regular file appears, including the moved archive/queue.txt, giving four paths.`]},"sh-find-07@v1":{title:`Temp cleanup that keeps the handover copy`,prompt:`After running the fixed code below, you want queue/restored.tmp, holding the handover copy's contents plus one Restore complete line, to be the only regular .tmp file left. Remove the other existing regular .tmp files, including those in subfolders, but keep the CSV and the cache.tmp folder. Arrange all four pieces so that preserved.txt is not left behind.`,code:`# ~/intake/  ← current directory
# └── queue/
#     ├── save.tmp
#     ├── junk.tmp
#     ├── keep.csv
#     ├── cache.tmp/
#     └── nested/
#         └── stale.tmp
# queue/save.tmp contents:
#   Handover approved
# queue/keep.csv contents:
#   retained
echo "Pre-checked" >> queue/save.tmp`,choices:[`find queue -type f -name "*.tmp" -delete`,`echo "Restore complete" >> queue/restored.tmp`,`mv preserved.txt queue/restored.tmp`,`cp queue/save.tmp preserved.txt`],hints:[`After each piece, write down which .tmp files exist.`,`Notice that the restored copy is also a .tmp file, and check whether an appended line could be overwritten by a later move.`],explanation:`If you do not keep a copy first, save.tmp is deleted and the handover copy is lost. If you create restored.tmp before the delete, that file is also a regular .tmp file and gets deleted. So the order is: keep a copy, delete by search, move the copy into place, then append the completion line. -type f excludes the cache.tmp folder with the same suffix, and -delete also handles stale.tmp inside nested. mv moves the kept copy away, so preserved.txt is not left behind.`},"sh-errors-05@v1":{title:`The code after a closing message`,prompt:`Choose the output shown on screen when you run the commands below in order.`,code:`# ~/scan/  ← current directory
# └── stage.log
# stage.log contents:
#   READY dockR
#   READY dockS
grep HOLD stage.log > /dev/null
echo "Scan finished"
echo $?`,choices:[`Scan finished
1`,`Scan finished
127`,`Scan finished
0`,`Scan finished
2`],answer:`Scan finished
0`,hints:[`Which command ran right before the one that reads the code?`,`When one more command succeeds after a failure, think about which result $? points to.`],explanation:`grep finds no matching line and ends with exit code 1, but the next echo still runs. The echo that prints Scan finished succeeds, so the most recent exit code becomes 0. So the final echo $? shows 0, not 1. > /dev/null only discards screen output and does not turn the status into success.`,choice_feedback:{"스캔 종료\n1":`Did you think the earlier failure code is kept even after the most recent echo succeeded?`,"스캔 종료\n127":`Did you think finding no matching line leaves the same code as a command name that cannot be found?`,"스캔 종료\n2":`Did you think grep leaves error code 2 when nothing matches, and the echo after it keeps that code?`}},"sh-subst-05@v2":{title:`Printing a status list`,prompt:`Choose the output of the code below. The second and fourth lines of states.txt are blank, and every line ends with a newline.`,code:`# ~/linecheck/  ← current directory
# └── states.txt
# states.txt contents:
#   received
#   
#   checked
#   
stamp=$(cat states.txt)
echo "[$stamp]"`,choices:[`[received

checked]`,`[received

checked

]`,`[received checked]`,`[received
checked]`],answer:`[received

checked]`,hints:[`Distinguish the newlines at the end of the file from the blank line between the contents.`,`Check whether command substitution removes newlines only at the end or throughout the contents.`],explanation:`Command substitution removes the newlines at the end of the output but keeps the blank line between received and checked. A variable's value inside double quotes passes its internal newlines to echo as they are. So the closing bracket comes right after checked, and one blank line remains between the two values. Removing trailing newlines is different from removing blank lines in the middle of the content.`,choice_feedback:{"[접수\n\n검사\n\n]":`Did you think command substitution keeps all the newlines at the end of the output too?`,"[접수 검사]":`Did you think echo turns newlines inside double quotes into single spaces?`,"[접수\n검사]":`Did you think command substitution removes blank lines wherever they are?`}},"sh-subst-06@v2":{title:`The file a manifest points to`,prompt:`This assumes bash. Select all commands that produce the same output as the contents of the one file selection.txt points to. The files shown all exist separately.`,code:`# ~/manifest/  ← current directory
# ├── selection.txt
# ├── cargo list.txt
# ├── cargo
# └── list.txt
# selection.txt contents:
#   cargo list.txt
# cargo list.txt contents:
#   Bundle approved
# cargo contents:
#   Loose item
# list.txt contents:
#   Attachment only
target=$(cat selection.txt)
____`,hints:[`Distinguish whether cat receives a file-name argument or standard input content.`,`Look for the forms that keep the space in the middle of the name and pass it as a single argument.`],explanation:`The name read from selection.txt contains a space. The two options using double quotes pass that whole name to cat as one argument and read the single line Bundle approved. Expanding it without quotes reads two files, cargo and list.txt. Sending the name to cat through a pipe or reading selection.txt itself prints only the file name, not the file contents. In zsh, the macOS default, even unquoted variables are not split into words.`,option_explanations:[`The double quotes pass the whole name cargo list.txt, space included, to cat as one argument, reading Bundle approved.`,`Unquoted, it splits at the space and reads two files, cargo and list.txt, giving Loose item and Attachment only.`,`A command substitution inside double quotes is not split again, so cargo list.txt is one argument and Bundle approved is read.`,`cat prints the name text it receives through the pipe as is, so cargo list.txt appears instead of the file contents.`,`It reads selection.txt itself, so only the name cargo list.txt appears, not the contents it points to.`]},"sh-subst-07@v1":{title:`Capturing results without the notice`,prompt:`notice.py sends a notice to standard error and the processing result to standard output. You want to store only the result in notice and keep the notice from appearing in the terminal. Select all expressions that make the whole output the three lines Collected=[Ready to ship], Check started and Check finished.`,code:`# ~/channel/  ← current directory
# └── notice.py
# notice.py contents:
#   import sys
#   print("Recheck", file=sys.stderr)
#   print("Ready to ship")
echo "Check started" > route.log
notice=____
echo "Collected=[$notice]"
echo "Check finished" >> route.log
cat route.log`,hints:[`Mark where each option sends the two output channels.`,`Hiding the notice from the screen is a different result from merging the notice into the variable's value.`],explanation:`Command substitution captures only standard output. The two options that discard standard error to /dev/null or save it to muted.log keep the notice out of the terminal and capture only the result. Without a redirection, the Recheck notice appears on screen first. 2>&1 mixes the notice into the captured value, and single quotes do not run the command but store the text as written. The start and end records in route.log are kept separately.`,option_explanations:[`Command substitution captures only standard output, and 2> /dev/null discards the Recheck notice, so notice holds only Ready to ship.`,`Command substitution captures only standard output and standard error goes to the screen, so the Recheck notice appears first.`,`2>&1 merges the notice into standard output, so notice holds Recheck and Ready to ship, splitting the Collected line in two.`,`Single quotes do not run the command, so notice stores the literal text $(python3 notice.py).`,`The Recheck notice on standard error is saved to muted.log, and command substitution captures only Ready to ship.`]},"sh-env-07@v1":{title:`What a default leaves in the variable`,prompt:`This runs fresh from the starting state shown. Choose the output shown on screen.`,code:`# ~/lanedefault/  ← current directory
lane=
echo "first:\${lane:-north}"
echo "var:$lane"
echo "second:\${lane:=south}"
echo "var:$lane"`,choices:[`first:north
var:north
second:north
var:north`,`first:north
var:
second:south
var:south`,`first:north
var:
second:south
var:`,`first:
var:
second:
var:`],answer:`first:north
var:
second:south
var:south`,hints:[`Write down separately the value used in each output and the value left in the variable afterward.`,`Check which point in time is seen by the line that reads the same variable right after a default expression.`],explanation:`lane starts as an empty value. :- only uses north in the output in place of the empty value and does not store it in lane, so the first variable check is empty. := uses south and also stores it in lane, so the last check shows south. Both forms can supply a default, but they differ in whether the value stays in the variable.`,choice_feedback:{"첫값:북문\n변수:북문\n둘값:북문\n변수:북문":`Did you think :-, which reads a default, also stores that value in the variable?`,"첫값:북문\n변수:\n둘값:남문\n변수:":`Did you think := also uses the default only in the output and leaves the variable unchanged?`,"첫값:\n변수:\n둘값:\n변수:":`Did you think a default is not used for a variable that was already created empty, even with the colon?`}},"sh-env-08@v1":{title:`Settings for this run and the next`,prompt:`The first program must print west, the next program must print east, and the shell's value must also be left as east. Select all command groups for the blank. This runs fresh from the starting state.`,code:`# ~/routeenv/  ← current directory
# └── read.py
# read.py contents:
#   import os
#   print(os.getenv("SHIP_LANE", "unset"))
SHIP_LANE=local
____
python3 read.py
echo "shell:$SHIP_LANE"`,hints:[`Split it into three columns: the first program's environment, the next program's environment, and the shell variable.`,`In execution order, mark which scope a plain assignment, export and an assignment before a command each affect.`],explanation:`SHIP_LANE=west before a command is passed to that one program only. Running with west first and then exporting east, or exporting east first and giving west to that single run, leaves east for the next run and the shell. Exporting only west makes the next run west as well, and writing east with a plain assignment alone does not pass it to a new program. Giving only a temporary value leaves the original local in the shell.`,option_explanations:[`The west before the command applies only to that run, and the east exported afterward stays for the next run and the shell.`,`After exporting west, nothing else is assigned, so the next run and the shell keep west: west, west, shell:west.`,`The plainly assigned east is not exported, so the next run does not get it and prints unset; only the shell has east.`,`east is exported first and the temporary west applies to that one run only, so the next run and the shell keep east.`,`The temporary west is used only for that run, and local is not exported, so the next run prints unset and the shell has local.`]},"sh-words-07@v2":{title:`Paths in a crate list`,prompt:`The files shown are all there is. Choose the output of the two printf commands in order. printf shows each argument wrapped in angle brackets, one per line.`,code:`# ~/cratepaths/  ← current directory
# ├── item1.csv
# ├── item3.csv
# └── .item2.csv
printf '<%s>\\n' item{1,2}.csv
printf '<%s>\\n' *.csv`,hints:[`Distinguish the step that builds names to pass to a command from the step that checks actual files.`,`Build the two names from the first command and the list of files the second command finds, then pass each to printf.`],explanation:`Braces build the two words item1.csv and item2.csv without checking whether they exist. In contrast, *.csv finds names that actually exist and expands to item1.csv and item3.csv. .item2.csv, which starts with a dot, is not matched by this pattern. printf does not open files and just shows the names it receives, so the nonexistent item2.csv also appears in the first output.`,choice_feedback:{"<item1.csv>\n<item1.csv>\n<item3.csv>":`Did you think braces also build names only for files that exist?`,"<item1.csv>\n<item2.csv>\n<item1.csv>\n<item2.csv>\n<item3.csv>":`Did you think printing a name with braces creates the missing item2.csv, so the * picks it up later?`,"<item1.csv>\n<item2.csv>\n<.item2.csv>\n<item1.csv>\n<item3.csv>":`Did you think hidden names starting with a dot are also matched by the * pattern?`}},"sh-words-08@v3":{title:`Reading the shift notes`,prompt:`You tried to read the contents of shift notes.txt inside input, but only the single line Lookup: appears. 2>/dev/null hides only the error messages. Choose the line to fix so the five lines of the file appear after Lookup:.`,code:`# ~/shiftview/  ← current directory
# └── input/
#     └── shift notes.txt
# input/shift notes.txt contents:
#   vehicle checked
#   driver checked
#   weight checked
#   shift checked
#   exit checked
folder=input
doc=shift notes.txt 2>/dev/null
echo "Lookup:"
cat "$folder/$doc" 2>/dev/null`,hints:[`When nothing appears below "Lookup:", write down the path cat actually received.`,`Track separately how words are split when the variable is created and how arguments are split when the variable is used.`],explanation:`On line 11, the notes.txt after doc=shift is read as a separate command. Writing doc="shift notes.txt" stores the value as one, so the whole file name stays in the variable. The double quotes in the last cat are the correct form, passing the already joined path as one argument. input, which has no spaces, is stored even when assigned without quotes.`,choice_feedback:{10:`Did you think a folder name is not stored when assigned without quotes, even if it has no spaces?`,13:`Did you think a $name inside double quotes is passed literally instead of being replaced with its value?`}},"sh-redirect-07@v2":{title:`An output target set twice`,prompt:`This assumes bash. Choose the screen output of running the commands below in order. The initial contents of the two files are exactly as shown.`,code:`# ~/routearchive/  ← current directory
# ├── draft.log
# └── archive.log
# draft.log contents:
#   Old draft
# archive.log contents:
#   Registered
printf 'Shipment confirmed\\n' > draft.log >> archive.log
echo 'Draft copy'; cat draft.log
echo 'Archive copy'; cat archive.log`,choices:[`Draft copy
Archive copy
Registered
Shipment confirmed`,`Draft copy
Old draft
Archive copy
Registered
Shipment confirmed`,`Draft copy
Shipment confirmed
Archive copy
Registered
Shipment confirmed`,`Draft copy
Archive copy
Shipment confirmed`],answer:`Draft copy
Archive copy
Registered
Shipment confirmed`,hints:[`Before the command runs, write down in order what each redirection does to its file.`,`Distinguish where the output finally goes from the file whose contents were already changed before that.`],explanation:`Redirections are processed from the left. > draft.log first empties that file, and then >> archive.log becomes the actual output target. So draft.log is left empty, and Shipment confirmed is appended after Registered in archive.log. The fact that only the last target receives the output does not undo the emptying of the file processed earlier. zsh, the default shell on macOS, writes to both files with this notation (MULTIOS).`,choice_feedback:{"작성본\n초안 남김\n보관본\n등록됨\n출고 확인":`Did you think that once a later target is set, the earlier redirection does not even empty its file?`,"작성본\n출고 확인\n보관본\n등록됨\n출고 확인":`Did you think writing two output targets records the same result in both files?`,"작성본\n보관본\n출고 확인":`Did you think the last >> also empties the existing archive file, like the earlier >?`}},"sh-redirect-08@v3":{title:`Original order and a sorted dispatch copy`,prompt:`At the end, save.txt must keep the original contents of ready.txt, from before dockA was added. ready.txt and dispatch.txt must both hold the same name-sorted list, including dockA. Place each of the four pieces exactly once.`,code:`# ~/dockpublish/  ← current directory
# └── ready.txt
# ready.txt contents:
#   dockM
#   dockE
#   dockQ
#   dockG
#   dockK`,hints:[`Write down which point in time each of the three files must preserve.`,`Track where the new name lands in the sort and what each file contains at each copy.`],explanation:`First copy the original order to save.txt. Add dockA to ready.txt, sort the whole file with sort -o, and finally copy it to dispatch.txt. If you append dockA after sorting, the new name stays at the very end, and if you copy first, the dispatch copy does not reflect the final order. sort -o reads the same file to the end before saving the sorted result.`},"sh-chain-07@v1":{title:`When sending fails after a check`,prompt:`Running the programs shown, select all commands that show exactly two lines on screen: Check passed and Send aborted. Each option runs fresh from the same starting state.`,code:`# ~/dispatchcheck/  ← current directory
# ├── check.py
# ├── ship.py
# └── note.py
# check.py contents:
#   import sys
#   print("Check passed")
#   sys.exit(0)
# ship.py contents:
#   import sys
#   print("Send aborted")
#   sys.exit(2)
# note.py contents:
#   print("Needs review")
____`,hints:[`First write down the exit code each of the check and send programs leaves.`,`Follow which point's exit result each connector looks at before running the next program.`],explanation:`The check ends with 0, so the send step runs after && and inside if. With this input, ; also runs the send after the check, producing the same two lines. But when the send after && fails with 2, the || that follows also runs Needs review. check || send skips the send because the check succeeded. Judging the output to be the same applies only to the input shown; ; does not stop anything when the check fails.`,option_explanations:[`The check passed, but the send after && fails with exit code 2, so the || that follows also prints Needs review.`,`The check ends with 0, so && runs the send, and even though the send fails with 2, the two lines already printed remain.`,`The check ends with 0, so the send in then runs, printing two lines: Check passed and Send aborted.`,`|| runs the next command only if the previous one failed, so with the check succeeding, only Check passed appears.`,`; runs the next command regardless of the result, so here too the send runs after the check, giving two lines.`]},"sh-errors-06@v2":{title:`An intake check notice`,prompt:`pyhton3 is a command that does not exist in this environment. Choose the screen output. The error message is hidden, but the command's exit code is not changed.`,code:`# ~/errreceipt/  ← current directory
# └── parcel.py
# parcel.py contents:
#   print("Intake check")
pyhton3 parcel.py 2>/dev/null
saved=$?
echo "Notice sent"
printf "saved:%s last:%s\\n" "$saved" "$?"`,choices:[`Notice sent
saved:1 last:0`,`Notice sent
saved:127 last:127`,`Notice sent
saved:127 last:0`,`Notice sent
saved:0 last:0`],answer:`Notice sent
saved:127 last:0`,hints:[`Separate the value saved right after the failure from the value left by the last command.`,`Make a table of $? and saved after each line, including the moment the notice is printed.`],explanation:`The command could not be found, so the exit code is 127, and the assignment right after it keeps that in saved. The echo that prints the notice succeeds, so $? after it is 0. So the saved 127 and the last command's 0 appear together. Discarding the error output does not change the original exit code, and saved keeps its stored value even as later commands run.`,choice_feedback:{"알림 완료\n보관:1 마지막:0":`Did you think a program that cannot be found leaves 1, like a command that fails to read a file?`,"알림 완료\n보관:127 마지막:127":`Did you think that once a failure is saved in a variable, $? keeps pointing to it even after the notice?`,"알림 완료\n보관:0 마지막:0":`Did you think the assignment right after the error stores its own success code instead of the earlier failure?`}},"sh-errors-07@v2":{title:`Tidying an intake report`,prompt:`At first there is only raw.log. You tried to save the READY rows in the results folder and also copy them to archive.log. The first mkdir succeeded, but the screen shows only Target folders, result, Selected and Archived. Choose the line to fix so that both result files are created. Error messages are hidden.`,code:`# ~/intakereport/  ← current directory
# └── raw.log
# raw.log contents:
#   READY dockB
#   HOLD dockF
#   READY dockJ
#   READY dockP
#   HOLD dockR
mkdir result
grep READY raw.log 2>/dev/null > results/ready.log
cp results/ready.log archive.log 2>/dev/null
echo "Target folders"; printf "%s\\n" result*
echo "Selected"; cat results/ready.log 2>/dev/null
echo "Archived"; cat archive.log 2>/dev/null`,hints:[`Compare, letter for letter, the name shown under Target folders with the path each command uses.`,`Connect the file each line reads, the file it creates and the parent folder it needs, and find the earliest mismatch.`],explanation:`Line 9 created result, but the two commands after it use results. Matching the name with mkdir results creates both the selected file and the archive file. The shell's > can create a file but does not create a missing parent folder. Even if the first command succeeded, check that it prepared the location the later steps need.`,choice_feedback:{10:`Did you think an output redirection creates a missing parent folder as well as the file?`,11:`Did you think a failed copy also cancels the selected file the earlier line tried to create?`}},"sh-errors-08@v2":{title:`Seeing the last line of a division error`,prompt:`The program ends with ZeroDivisionError. Select all commands that show only the single line ZeroDivisionError: division by zero on screen. Each option runs fresh from the same starting state.`,code:`# ~/divisioncheck/  ← current directory
# └── divide.py
# divide.py contents:
#   available = 0
#   total = 18
#   print(total/available)
____`,hints:[`Check whether the channel the error comes out of is connected to the channel tail reads.`,`Distinguish the program's run output from the code written in the file, and follow each redirection and pipe to see where the last line goes.`],explanation:`A Traceback comes out on standard error. Either merge errors into the pipe's standard output with 2>&1 and keep the last line with tail, or save errors to a file with 2> and read that file's last line. Passing only standard output through a pipe or into a file leaves the whole error on screen, and cat reads the program's text, not its run errors.`,option_explanations:[`A pipe passes only standard output to tail, so the whole Traceback, which is standard error, still appears on screen.`,`2>&1 merges the Traceback into the pipe's standard output, so tail keeps only the last error line.`,`> sends only standard output to the file, so the whole Traceback appears on screen and the empty error.log has nothing to read.`,`cat does not run the program but reads the text in the file, so its last line, print(total/available), appears.`,`2> saves the Traceback to error.log so it does not appear on screen, and tail reads that file's last error line.`]},"sh-files-07@v1":{title:`Copying into an existing backup folder`,prompt:`Choose what appears on screen after all the commands run. backup is a folder that exists from the start.`,code:`# ~/foldercopy/  ← current directory
# ├── inbox/
# │   └── report.txt
# └── backup/
#     └── report.txt
# inbox/report.txt contents:
#   dispatch=ready
#   truck=K
#   gate=west
#   shift=day
#   seal=ok
# backup/report.txt contents:
#   dispatch=held
cp -r inbox backup
echo "audit=done" >> inbox/report.txt
cat backup/report.txt
cat backup/inbox/report.txt`,hints:[`Write down the full paths of the original, the existing backup file and the new copy.`,`Track each file's contents separately right after the folder copy and after the line is appended to the original.`],explanation:`The target backup is an existing folder, so inbox is copied into it as a whole folder. The existing backup/report.txt stays as is, and the copy is at backup/inbox/report.txt. The audit=done appended to the original afterward is not automatically reflected in the copy already made. cp also leaves the original in place.`,choice_feedback:{"dispatch=ready\ntruck=K\ngate=west\nshift=day\nseal=ok\ndispatch=ready\ntruck=K\ngate=west\nshift=day\nseal=ok":`Did you think copying the whole folder also overwrites the report.txt with the same name in backup?`,"dispatch=held\ndispatch=ready\ntruck=K\ngate=west\nshift=day\nseal=ok\naudit=done":`Did you think the copy stays linked to the original, so later appended lines change it too?`,"dispatch=held\ncat: backup/inbox/report.txt: No such file or directory":`Did you think cp -r skips the folder copy when the target folder already exists?`}},"sh-files-08@v1":{title:`Moving order sheets, keeping the checklist`,prompt:`You want to move only the two .txt files in queue into done, and keep queue/.checkpoint and done/keep.txt exactly as they are, contents included. The queue folder must remain too. Select all command groups for the blank.`,code:`# ~/selectivemove/  ← current directory
# ├── queue/
# │   ├── order1.txt
# │   ├── order2.txt
# │   └── .checkpoint
# └── done/
#     └── keep.txt
# queue/order1.txt contents:
#   truck=L
#   load=6
#   gate=east
#   shift=night
#   seal=ok
# queue/order2.txt contents:
#   truck=M
# queue/.checkpoint contents:
#   review=pending
# done/keep.txt contents:
#   keep=approved
____`,hints:[`For each command, distinguish whether its target is a folder name or a file list the shell expanded.`,`After running, write down the hidden and regular files in queue and the existing and new files in done separately.`],explanation:`queue/* does not include the hidden .checkpoint, so only the two order sheets move into done. Copying the two .txt files and then deleting only those two originals gives the same state. Moving the folder itself takes the checklist into done/queue as well, and adding rm -r queue makes the checklist you wanted to keep disappear. Copying the whole folder leaves the original order sheets behind, and the copies end up at a different path.`,option_explanations:[`queue/* expands without .checkpoint, which starts with a dot, so only the two order sheets move into done.`,`Moving queue as a folder makes it done/queue, so the checklist goes in too and the queue folder disappears.`,`It copies the two .txt files into done and deletes only the originals in queue, so the checklist and queue remain.`,`The order sheets move, but rm -r queue deletes the whole folder, including the .checkpoint checklist you wanted to keep.`,`Copying the whole folder creates copies under done/queue, and the original order sheets stay in queue.`]},"sh-script-07@v1":{title:`Arguments relayed to another script`,prompt:`relay.sh passes the arguments it receives on to record.sh. Choose the full screen output.`,code:`# ~/argumentrelay/  ← current directory
# ├── relay.sh
# └── record.sh
# relay.sh contents:
#   echo "before:$#"
#   bash record.sh "$@"
# record.sh contents:
#   echo "after:$#"
#   for a in "$@"; do echo "[$a]"; done
bash relay.sh "Gate East" urgent`,choices:[`before:2
after:3
[Gate]
[East]
[urgent]`,`before:2
after:2
[Gate East]
[urgent]`,`before:2
after:1
[Gate East urgent]`,`before:3
after:3
[Gate]
[East]
[urgent]`],answer:`before:2
after:2
[Gate East]
[urgent]`,hints:[`Write the argument list each of the two scripts receives in separate columns.`,`Check which boundaries the quotes in the first run and the quotes used when passing to the next run preserve.`],explanation:`Gate East, wrapped in double quotes at the start, is one argument and urgent is another, so relay receives 2. "$@" inside relay keeps those boundaries and passes the same two arguments to record. The loop in record also prints the two arguments one at a time, so the first value, which contains a space, is not split again.`,choice_feedback:{"전달 전:2\n전달 후:3\n[Gate]\n[East]\n[urgent]":`Did you think a space protected by quotes is split again when passed to the next script?`,"전달 전:2\n전달 후:1\n[Gate East urgent]":`Did you think "$@" becomes one argument with all the arguments joined by spaces?`,"전달 전:3\n전달 후:3\n[Gate]\n[East]\n[urgent]":`Did you think a space inside the quotes of the first command also counts as an argument separator?`}},"sh-script-08@v1":{title:`Script run that only leaves a result file`,prompt:`run.sh should write a result file into job, but after it runs, the terminal's location and MODE must be what they were at the start. The full output must be three lines: /home/mina/childjob, idle, packed. Choose every way of running the script that fits the blank. The * after run.sh marks it as executable.`,hints:[`Write the terminal's location and variables in one column and the files written to disk in another.`,`For each option, check which shell runs the script's lines and what remains in each column after it ends.`],explanation:`Running it with bash, ./ or sh changes cd and MODE only inside a child shell, so the original terminal keeps its location and value. The result file, however, is written to the real job/result.txt, so it survives after the script ends and packed can be read. source and the dot command run the script in the current shell, so the location and MODE change too, which misses the goal.`,code:`# ~/childjob/  ← current directory
# ├── job/
# │   └── manifest.txt
# └── run.sh*
# job/manifest.txt contents:
#   truck=L
#   load=6
#   gate=east
#   shift=night
#   seal=ok
# run.sh contents:
#   #!/bin/bash
#   cd job
#   MODE=packed
#   echo "$MODE" > result.txt
MODE=idle
____
pwd
echo "$MODE"
cat job/result.txt`,option_explanations:[`cd and MODE change only in a child shell, so the location and idle stay, and packed remains in job/result.txt.`,`source runs in the current shell: the location moves to job, MODE becomes packed, and cat job/result.txt finds no file.`,`An executable script also runs in a child shell, so the location and idle stay, and the packed written to the file remains.`,`A leading . works like source and runs in the current shell, moving to /home/mina/childjob/job and setting MODE to packed.`,`sh also runs a child shell, so the location and MODE stay, and packed is read from the job/result.txt it really wrote.`]},"sh-python-07@v1":{title:`Virtual environment after changing folders`,prompt:`You activate a virtual environment, move into batch, and run audit.py from another folder. Choose the full output. The first value compares the current Python environment's location with VIRTUAL_ENV.`,hints:[`Separate the path that picks which Python runs from the working directory where file lookups start.`,`Mark, in order, which state activate, cd and the file path each change.`],explanation:`The workenv executable path that activate put at the front of PATH stays in place even after cd changes the working directory. So python3, run by name, is the one in workenv, and the comparison is True. Giving the Python file as ../tools does not move the working directory to tools, so getcwd() is batch.`,code:`# ~/envdispatch/  ← current directory
# ├── tools/
# │   └── audit.py
# └── batch/
#     └── manifest.txt
# tools/audit.py contents:
#   import os
#   import sys
#   print(sys.prefix == os.environ["VIRTUAL_ENV"])
#   print(os.getcwd())
# batch/manifest.txt contents:
#   truck=L
#   load=6
#   gate=east
#   shift=night
#   seal=ok
python3 -m venv workenv
source workenv/bin/activate
cd batch
python3 ../tools/audit.py`,choice_feedback:{"False\n/home/mina/envdispatch/batch":`Did you think that cd into a subfolder automatically deactivates the virtual environment?`,"True\n/home/mina/envdispatch/tools":`Did you think that running Python with a file path also moves the working directory to that file's folder?`,"True\n/home/mina/envdispatch":`Did you think the folder where the virtual environment was created stays fixed as Python's working directory?`}},"sh-python-08@v2":{title:`Audit script interpreter check`,prompt:`Running audit.py with the virtual environment should print True on the first line, followed by the manifest. Right now the first line is False. Without changing audit.py or the manifest, choose the command line that must be fixed. base is a variable holding the path that which looked up at the start.`,hints:[`Put the lookup results before and after activating the environment, and the value stored in the variable, on a timeline.`,`Check what a command found by name refers to and what a run through an already stored path refers to.`],explanation:`base stores, as text, the Python path looked up before activate. When activate changes PATH, that text is not recomputed to the new path. Changing line 17 to python3 audit.py picks the workenv executable now at the front of PATH, which prints True, and the manifest is still read as before.`,code:`# ~/interpreteraudit/  ← current directory
# ├── audit.py
# └── manifest.txt
# audit.py contents:
#   import os
#   import sys
#   print(sys.prefix == os.environ["VIRTUAL_ENV"])
# manifest.txt contents:
#   truck=L
#   load=6
#   gate=east
#   shift=night
#   seal=ok
base=$(which python3)
python3 -m venv workenv
source workenv/bin/activate
"$base" audit.py
cat manifest.txt`,choice_feedback:{14:`Did you think that looking up a path with which and storing it in a variable changes the current Python environment?`,16:`Did you think that activating with source always changes PATH only in a child shell?`}},"sh-text-08@v1":{title:`Matching lines versus matches`,prompt:`Choose the output of this command on events.log. The five lines shown are the whole file.`,hints:[`First mark whether each line matches the pattern, and note repeats within one line separately.`,`Check how each of the two options changes the comparison and the unit being counted.`],explanation:`-i matches error and ERROR as the same pattern, and -c counts matching lines, not matching words. The first line contains ERROR twice but counts once; adding the third and fourth lines gives 3. A case-sensitive search would find 2 lines, but this command has -i.`,code:`# ~/incidentcount/  ← current directory
# └── events.log
# events.log contents:
#   PACK ERROR seal ERROR label
#   PACK ok
#   SHIP error route
#   LOAD ERROR scale
#   SHIP ready
grep -ic ERROR events.log`,choice_feedback:{4:`Did you think -c counts every occurrence of the pattern?`,2:`Did you think grep still finds only uppercase ERROR even with -i?`,5:`Did you think -c counts every line in the file whether or not it matches?`}},"sh-text-09@v2":{title:`Delivery region list`,prompt:`The output should list each delivery region once in alphabetical order: three lines, east, north, west. It currently prints five lines, with west and east repeated. Choose the line to fix. The five rows shown are the whole input. names.txt keeps its original order, and the sorted copy is kept separately in sorted.txt.`,hints:[`Draw arrows from the file each command reads to the file it writes.`,`Write down the line order of the file holding the sorted result and of the file uniq actually reads when merging duplicates.`],explanation:`sort wrote its sorted result to sorted.txt, and names.txt stays in the original order. Changing line 11 to uniq sorted.txt > unique.txt reads the sorted copy, where equal regions sit next to each other, and merges the duplicates. In names.txt, which uniq reads now, equal regions are apart, so all five lines remain.`,code:`# ~/projectedroute/  ← current directory
# └── loads.csv
# loads.csv contents:
#   truckN,west
#   truckP,east
#   truckQ,west
#   truckR,north
#   truckS,east
cut -d, -f2 loads.csv > names.txt
sort names.txt > sorted.txt
uniq names.txt > unique.txt
cat unique.txt`,choice_feedback:{10:`Did you think writing the sorted result to a new file also reorders the original file?`,9:`Did you think extracting only the second field automatically merges rows with the same region?`}},"sh-find-08@v1":{title:`Collecting CSV contents, not names`,prompt:`You want to gather the contents of every regular .csv file under dispatch and print them in alphabetical order. File paths and the folder named box.csv itself must not appear in the output. Choose every command that fits the blank. sort sets the output order.`,hints:[`Separate the step that builds the list of paths from the step that opens the files at those paths.`,`For each option, check the starting scope, the file type and what is passed to cat.`],explanation:`-exec cat {} + passes the found paths to cat as file arguments, so cat reads their contents. Whichever order -type f and -name are written in, both conditions are checked, so both of those options work. Sorting only the paths prints file names, and cat on a glob that looks only directly inside dispatch misses the deeper old.csv and also targets the box.csv folder. Searching without -type also passes the folder to cat and mixes in an error.`,code:`# ~/contentcollection/  ← current directory
# └── dispatch/
#     ├── current.csv
#     ├── history/
#     │   └── old.csv
#     ├── box.csv/
#     │   └── marker.txt
#     └── note.txt
# dispatch/current.csv contents:
#   parcelA,west
#   parcelC,north
#   parcelE,west
# dispatch/history/old.csv contents:
#   parcelB,east
#   parcelD,south
# dispatch/box.csv/marker.txt contents:
#   folder marker
# dispatch/note.txt contents:
#   ignored note
____`,option_explanations:[`find prints only the paths it finds, so dispatch/current.csv and dispatch/history/old.csv appear instead of contents.`,`-exec cat {} + passes both .csv paths to cat, which reads the five content lines, and sort orders them.`,`* expands only one level down, missing old.csv in history, and passes the box.csv folder, adding an Is a directory error.`,`Without -type f the box.csv folder reaches cat too, so an Is a directory error appears before the five lines.`,`-type f after -name still checks both conditions, so only the contents of the two regular .csv files reach cat.`]},"sh-subst-08@v3":{title:`Swapping the audit record`,prompt:`At the end, receipt.txt must hold the full contents audit.txt had before the change, and audit.txt must hold the contents of revised.txt. The final screen must show the final contents of both files, receipt.txt first and then audit.txt. Place all four pieces, each once.`,hints:[`Separate the file contents at the moment they go into the variable from what will end up in the real files.`,`After the variable is set, check which source each of the two writes reads and whether either write depends on the other.`],explanation:`Command substitution stores the contents at the moment it runs in saved, and the variable does not reread audit.txt after the file changes. Once saved is set, replacing the file and writing saved to receipt.txt are independent of each other, so both orders work. After both are done, the last piece prints the old and new contents.`,code:`# ~/capturedhandoff/  ← current directory
# ├── audit.txt
# └── revised.txt
# audit.txt contents:
#   batch=held
#   truck=T
#   gate=north
#   shift=day
#   seal=wait
# revised.txt contents:
#   batch=ready
#   truck=T
#   gate=south
#   shift=night
#   seal=closed`},"sh-path-08@v1":{title:`Intake queue and inspection logs`,prompt:`Choose what the screen shows when these commands run in order. The output of ls is not kept on screen.`,hints:[`For each command, write the current location and the previous location in two columns.`,`Separate the line that only looks into a folder from the lines that actually move, then trace the two jumps back in turn.`],explanation:`ls archive only looks at that folder and does not change the current location. The first cd - returns to queue and prints the path, and the previous location for that move is logs. The second cd - goes back to logs and prints the path. The final pwd also shows logs. cd - does not go to the parent folder. > /dev/null only discards the output of ls and does not affect the location.`,code:`# ~/handoff/
# ├── queue/  ← current directory
# │   └── manifest.csv
# └── logs/
#     ├── current.csv
#     └── archive/
#         └── old.txt
# queue/manifest.csv contents:
#   item,qty
#   relay,4
#   sensor,7
#   valve,3
#   motor,2
# logs/current.csv contents:
#   item,qty
#   clamp,8
#   pipe,6
#   gauge,5
#   wheel,9
# logs/archive/old.txt contents:
#   previous inspection
cd ../logs
ls archive > /dev/null
cd -
cd -
pwd`,choice_feedback:{"/home/mina/handoff/queue\n/home/mina/handoff/queue\n/home/mina/handoff/queue":`Did you think the previous location remembered by cd - is not updated after one jump back?`,"/home/mina/handoff\n/home/mina\n/home/mina":`Did you think cd - moves up one folder instead of to the previous location?`,"/home/mina/handoff/logs\n/home/mina/handoff/logs/archive\n/home/mina/handoff/logs/archive":`Did you think giving ls a folder name also moves the current location into it after listing?`}},"sh-path-09@v1":{title:`Pending files at two sites`,prompt:`In north you set the variable doc, then move to south. The output must show only the contents of north's pending.csv and then the current location /home/mina/loadselect/south. Choose every assignment that meets this goal while keeping the files and the final location.`,hints:[`Write down the text stored in the variable and, separately, where cat interprets that text as a path.`,`For each option, split the part fixed at assignment time from the part decided after the move.`],explanation:`The variable holds a path string, not the file itself. Option 1 builds an absolute path, and option 5 runs pwd at the starting location to build one, so both still point to north's file after the move. Option 3 is a relative path that goes up one level from south, where cat runs, and into north. pending.csv and ./pending.csv read south's file at the time of use. $(pwd) is replaced by its result even inside double quotes.`,code:`# ~/loadselect/
# ├── north/  ← current directory
# │   └── pending.csv
# └── south/
#     └── pending.csv
# north/pending.csv contents:
#   item,qty
#   relay,4
#   sensor,7
#   valve,3
#   motor,2
# south/pending.csv contents:
#   item,qty
#   clamp,8
#   pipe,6
#   gauge,5
#   wheel,9
____
cd ../south
cat "$doc"
pwd`,option_explanations:[`An absolute path from home, so north's five lines are read after the move and the location stays south.`,`The variable holds only the file name, so cat run in south prints south's five lines.`,`From south, where cat runs, it goes up one level and into north, so north's five lines appear.`,`./ means the folder at the time of use, so south's five lines appear.`,`pwd run first in north is stored as an absolute path string, so north's file is read even after the move.`]},"sh-chain-08@v1":{title:`Receipt and seal records`,prompt:`Choose what the screen shows when the commands run in order. false is a command that signals failure.`,hints:[`Record separately whether each command succeeded and which file changes have already happened.`,`Separate the commands skipped after the failure from those that finished before it, and check which command ran just before $? is read.`],explanation:`The first echo succeeds, so receipt.txt now says received. false ends with exit code 1, so the seal write after it is skipped, but the file already written is not rolled back. The next echo $? prints that failure code 1. echo succeeding afterwards is separate from reading the value it prints first. So the changed receipt record is followed by the original seal record.`,code:`# ~/sealledger/  ← current directory
# ├── receipt.txt
# └── seal.txt
# receipt.txt contents:
#   item,qty
#   relay,4
#   sensor,7
#   valve,3
#   motor,2
# seal.txt contents:
#   seal pending
echo "received" > receipt.txt && false && echo "sealed" > seal.txt
echo $?
cat receipt.txt
cat seal.txt`,choices:[`0
received
sealed`,`1
received
seal pending`,`1
item,qty
relay,4
sensor,7
valve,3
motor,2
seal pending`,`0
received
seal pending`],answer:`1
received
seal pending`,choice_feedback:{"0\n접수 완료\n봉인 완료":`Did you think false exits with 0, the code for success?`,"1\nitem,qty\nrelay,4\nsensor,7\nvalve,3\nmotor,2\n봉인 대기":`Did you think that when one command in an && chain fails, earlier file writes are undone automatically?`,"0\n접수 완료\n봉인 대기":`Did you think echo $? reads echo's own success code 0 before printing?`}},"sh-chain-09@v1":{title:`Replacing the approved report`,prompt:`You want to run make.py once to build a new report. On success, report.txt should be replaced with the new content; on failure, the five lines of the approved report.txt must stay. Choose every command that, when the run fails with exit code 2 as it does now, leaves the original five lines for the final cat. draft.txt does not exist at first.`,hints:[`Separate the file where new output first lands from the final approved file.`,`Check separately when writing starts and when mv runs, and trace the approved file's contents before and after the failure.`],explanation:`> report.txt empties the existing file before the program runs, so it cannot protect the original even on failure. Writing the new content to a separate draft.txt and running mv only on exit code 0 keeps the approved file. && and if ... then meet that condition. ; runs mv regardless of failure, and || runs mv on failure, so both replace the approved file with partial output.`,code:`# ~/approvedreport/  ← current directory
# ├── report.txt
# └── make.py
# report.txt contents:
#   item,qty
#   clamp,8
#   pipe,6
#   gauge,5
#   wheel,9
# make.py contents:
#   import sys
#   print("item,qty")
#   print("relay,4")
#   sys.exit(2)
____
cat report.txt`,option_explanations:[`The approved file is emptied before the program runs, so only item,qty and relay,4 remain after the failure.`,`; runs mv regardless of failure, replacing the approved file with the two partial lines.`,`The program exits with code 2, so mv after && is skipped and the approved file keeps its five lines.`,`The if condition fails with exit code 2, so then never runs and the approved file keeps its five lines.`,`Exit code 2 is a failure, so mv after || runs and the approved file becomes the two partial lines.`]},"sh-words-09@v1":{title:`Gathering shift plan CSVs`,prompt:`You want to print the contents of the two non-hidden CSV files in the shift plans folder, in name order, without changing any file. Choose every command that, from the starting state shown, prints just the five lines of each file in turn.`,hints:[`Mark which parts of the command line are inside quotes and which are outside.`,`Check separately how the space in the folder name and the asterisk that finds files each need to be handled.`],explanation:`Quoting the folder path that has a space while leaving * outside keeps the path as one word and expands *.csv into the two file names. Each expanded name still points to one file even when it contains a space. In a for loop, taking each name into f and reading "$f" also works. Putting * inside the quotes makes the asterisk part of a literal file name, which is not found, and leaving the path unquoted splits it into shift and plans. * does not match hidden files that start with a dot, and .txt does not match *.csv.`,code:`# ~/  ← current directory
# └── shift plans/
#     ├── day a.csv
#     ├── day b.csv
#     ├── .hold.csv
#     └── note.txt
# shift plans/day a.csv contents:
#   item,qty
#   relay,4
#   sensor,7
#   valve,3
#   motor,2
# shift plans/day b.csv contents:
#   item,qty
#   clamp,8
#   pipe,6
#   gauge,5
#   wheel,9
# shift plans/.hold.csv contents:
#   held,1
# shift plans/note.txt contents:
#   next shift
____`,option_explanations:[`Quoting the asterisk too makes cat look for a file literally named with *, so it errors and prints no CSV content.`,`The quotes keep the spaced path together and the outside * finds both CSVs, printing all ten lines in name order.`,`The arguments split at the space, so cat looks for shift and plans/*.csv, errors, and prints no CSV content.`,`Each expanded name goes into f and is read inside double quotes, so both CSVs' ten lines appear in name order.`]},"sh-env-09@v1":{title:`Empty zone in program and shell`,prompt:`Choose what the screen shows when this runs from the starting state shown. Blank lines in the options are part of the output.`,hints:[`Separate whether the variable reached the program from whether the value it received is empty.`,`Write down Python's default-value condition and the shell's, then check what goes between the two output labels.`],explanation:`export ZONE="" sets ZONE to an empty string and passes it to Python too. The default in os.getenv is used only when the variable is missing, so Python prints a blank line. The shell's \${ZONE:-backup-zone}, by contrast, uses the fallback when the variable is missing or empty, so backup-zone appears. The quotes in the assignment are not part of the value, and :- does not store the fallback in ZONE.`,code:`# ~/emptyzone/  ← current directory
# └── probe.py
# probe.py contents:
#   import os
#   print(os.getenv("ZONE", "unknown"))
export ZONE=""
echo "Program:"
python3 probe.py
echo "Shell:"
echo "\${ZONE:-backup-zone}"
echo "End"`,choices:[`Program:
unknown
Shell:
backup-zone
End`,`Program:

Shell:

End`,`Program:

Shell:
backup-zone
End`,`Program:
""
Shell:
""
End`],answer:`Program:

Shell:
backup-zone
End`,choice_feedback:{"프로그램:\n미정\n셸:\n대체구역\n끝":`Did you think exporting an empty string passes the variable to the program as if it were missing?`,"프로그램:\n\n셸:\n\n끝":`Did you think the shell's :- also uses the fallback only when the variable is missing entirely?`,'프로그램:\n""\n셸:\n""\n끝':`Did you think the two double quotes used in the assignment are stored as the value?`}},"sh-files-09@v1":{title:`Moving onto an existing archive`,prompt:`archive.csv is an existing file, not a folder. If the two files in the comments are all there is, choose the output after all the commands run.`,hints:[`Check whether the destination is an existing file or a folder, then sketch both names before and after the command.`,`Check what happens to the file contents and whether the original name remains.`],explanation:`mv incoming.csv archive.csv overwrites the existing archive.csv with the contents of incoming.csv and does not keep the original name incoming.csv. It does not join the two files, and without an extra option it does not protect a file with the same name. So cat reads the new five lines, and ls shows only archive.csv.`,code:`# ~/replacearchive/  ← current directory
# ├── incoming.csv
# └── archive.csv
# incoming.csv contents:
#   item,qty
#   relay,4
#   sensor,7
#   valve,3
#   motor,2
# archive.csv contents:
#   item,qty
#   clamp,8
#   pipe,6
#   gauge,5
#   wheel,9
mv incoming.csv archive.csv
cat archive.csv
ls`,choice_feedback:{"item,qty\nclamp,8\npipe,6\ngauge,5\nwheel,9\nitem,qty\nrelay,4\nsensor,7\nvalve,3\nmotor,2\narchive.csv":`Did you think mv appends the moved contents after the existing destination file's contents?`,"item,qty\nclamp,8\npipe,6\ngauge,5\nwheel,9\narchive.csv\nincoming.csv":`Did you think mv without options refuses to move when the destination exists and keeps both files?`,"item,qty\nrelay,4\nsensor,7\nvalve,3\nmotor,2\narchive.csv\nincoming.csv":`Did you think mv keeps the original file name, like a copy, even when it overwrites the destination?`}},"sh-redirect-09@v1":{title:`Handing over the inspection log`,prompt:`You want to replace all.log with the current five lines of recent.log, show only the lines containing OK on screen first, and then check Log: and the whole of all.log. recent.log itself stays as it is. Choose every command that meets this goal.`,hints:[`Draw the flow that reaches the log file and the flow that reaches the screen.`,`For each option, check where the filtering happens and whether the existing file is replaced or appended to.`],explanation:`Placing tee before grep writes all five lines to all.log and passes the same content down the pipe, so only the OK lines stay on screen. Saving everything with > and then reading the saved file with grep after ; gives the same result. Putting tee after grep records only the two filtered lines, and tee -a appends while keeping the existing PREVIOUS signed, which breaks the replace requirement.`,code:`# ~/inspectionlog/  ← current directory
# ├── recent.log
# └── all.log
# recent.log contents:
#   OK binA
#   WAIT binB
#   OK binC
#   STOP binD
#   WAIT binE
# all.log contents:
#   PREVIOUS signed
____
echo "Log:"
cat all.log`,option_explanations:[`tee records all five lines before filtering and grep narrows the screen to two OK lines, so the log keeps everything.`,`Only the two OK lines from grep reach tee, so all.log records just two lines.`,`All five lines are saved first, then grep shows only the two OK lines, so the log read later keeps everything.`,`-a appends the five lines after PREVIOUS signed, so the log being checked shows six lines.`]},"sh-script-09@v1":{title:`Cleanup script exit code`,prompt:`Choose what the screen shows when these commands run in order.`,hints:[`Follow the three lines in the script in order and first mark whether each one succeeds or fails.`,`Recall what -e tells bash to do when a command fails. $? on the last line holds the exit code of the whole bash run on the line before it.`],explanation:`A script run with bash -e stops the moment a command fails. Cleanup started has already been printed, and when cat fails to find old.log the script stops, so Cleanup finished never runs. A script's exit code is the code of the last command it ran; in the stopped script that is the failed cat, so it is 1. -e applies only to that script, so the next echo in the terminal still runs and prints code 1. Without -e, Cleanup finished would also print and the last echo would succeed, giving code 0. set -e at the top of an AI-generated script does the same thing.`,code:`# ~/  ← current directory
# └── tidy.sh
# tidy.sh contents:
#   echo "Cleanup started"
#   cat old.log
#   echo "Cleanup finished"
bash -e tidy.sh
echo "code $?"`,choices:[`Cleanup started
cat: old.log: No such file or directory
Cleanup finished
code 0`,`Cleanup started
cat: old.log: No such file or directory
Cleanup finished
code 1`,`Cleanup started
cat: old.log: No such file or directory
code 1`,`Cleanup started
cat: old.log: No such file or directory
code 0`],answer:`Cleanup started
cat: old.log: No such file or directory
code 1`,choice_feedback:{"정리 시작\ncat: old.log: No such file or directory\n정리 끝\n코드 0":`Did you think the lines after a failed line still run even with -e?`,"정리 시작\ncat: old.log: No such file or directory\n정리 끝\n코드 1":`Did you think -e runs the remaining lines to the end and only changes the exit code to failure?`,"정리 시작\ncat: old.log: No such file or directory\n코드 0":`Did you think a stopped script still ends with the exit code of its last successful line?`}},"sh-script-10@v1":{title:`Folder-making helper script`,prompt:`Put each option in the blank of mk.sh and run the commands below. Choose every option for which the last command prints the three lines [April], [March close] and [mk.sh].`,hints:[`For each option, write each argument mkdir receives inside its own [ ].`,`Recall how far double quotes group text together, and whether an unquoted value is split again at spaces.`],explanation:`Running bash mk.sh "March close" April makes $1 March close and $2 April. "$@" expands the received arguments exactly as they were split, and "$1" "$2" also quotes each one, so mkdir creates two folders, March close and April, which * lists in name order. Unquoted $@ is split again at spaces into three folders, March, close and April, and "$1 $2" joins both values inside one pair of quotes into a single folder named March close April. "$#" is the number of arguments, so it creates a folder named 2. "$1" "$2" gives the same result only when there are exactly two arguments, so use "$@" when the count may vary. When an AI-generated wrapper script passes its arguments on to another command, quoting them as "$@" keeps names with spaces intact.`,code:`# ~/  ← current directory
# └── mk.sh
# mk.sh contents:
#   mkdir ____
bash mk.sh "March close" April
printf '[%s]\\n' *`,option_explanations:[`The two arguments expand exactly as received, so mkdir creates one March close folder and one April folder.`,`Without quotes, March close splits again at the space, creating three folders: March, close and April.`,`$# is the argument count, so mkdir creates only one folder, named 2.`,`Each argument is passed in its own double quotes, creating one March close folder and one April folder.`,`Both values are joined inside one pair of quotes into one argument, creating a single folder named March close April.`]},"sh-python-09@v1":{title:`Tool that takes a memo option`,prompt:`Choose what the screen shows when this command runs.`,hints:[`First write down how many words the shell splits this command line into, based on spaces and quotes.`,`Recall what goes into sys.argv[0] and where list numbering starts.`],explanation:`The shell splits the words after python3 at spaces but keeps the double-quoted March close as one word, removing the quotes before passing it on. Python stores those words in sys.argv in order: sys.argv[0] is the file name note.py, followed by --memo, March close and -q. Numbering starts at 0, so sys.argv[2] is March close. An option such as --memo is a separate argument from the value after it, so the option's value sits at the next index. This is why, when told to run an AI-made tool as python3 tool.py --name "Kim Mina", you must not remove the quotes around a value with a space.`,code:`# ~/  ← current directory
# └── note.py
# note.py contents:
#   import sys
#   print(sys.argv[2])
python3 note.py --memo "March close" -q`,choices:[`March close`,`-q`,`March`,`--memo`],answer:`March close`,choice_feedback:{"-q":`Did you think sys.argv holds only the arguments, from index 0, without the file name?`,"3월":`Did you think arguments are still split at the space even inside double quotes?`,"--memo":`Did you think sys.argv[0] is python3 and the file name goes in index 1?`}},"sh-python-10@v1":{title:`Printing the cafe menu board`,prompt:`__init__.py is an empty file. Choose every way of running the code that prints 4500 won when placed in the blank.`,hints:[`For each option, write down the folder where Python starts looking for modules and check whether price.py is there.`,`Recall what sets the first search location when you run by file path and when you run with -m.`],explanation:`import price looks for price.py in the module search locations. Running by file path, as in python3 cafe/menu/board.py or cd cafe && python3 menu/board.py, makes the menu folder holding that file the first search location, so price is found from any working directory and 4500 won appears. With -m, the working directory is the search location. python3 -m board run from menu works because price.py is there, but pointing -m at the package path from cafe or home finds board.py yet not price.py, raising ModuleNotFoundError: No module named 'price'. So -m does not fix every import error. Check whether the code's imports start from the package name (from menu import price) or use a bare same-folder name (import price), and follow the run instructions in the README.`,code:`# ~/  ← current directory
# └── cafe/
#     ├── __init__.py
#     └── menu/
#         ├── __init__.py
#         ├── board.py
#         └── price.py
# cafe/menu/board.py contents:
#   import price
#   print(price.won(4500))
# cafe/menu/price.py contents:
#   def won(n):
#       return str(n) + " won"
____`,option_explanations:[`-m searches the working directory cafe, so price inside menu is not found and ModuleNotFoundError is raised.`,`Run by file path, menu (where board.py lives) is searched first, so price is found and 4500 won appears.`,`The working directory is menu, so -m finds both board and price there and 4500 won appears.`,`board.py is found, but the search location is home, so import price raises ModuleNotFoundError.`,`Even from cafe, running by file path makes menu the first search location, so 4500 won appears.`]},"sh-errors-09@v1":{title:`Running run.py from home`,prompt:`Choose what the screen shows when these commands run in order. The home folder (~) is /home/mina, and the shell is bash.`,hints:[`Separate the program the shell must find on the first line from the file that program must find.`,`The name at the start of an error line is the program that raised it. Exit codes can differ by the kind of failure.`],explanation:`The program python3 exists, so the shell runs Python. Python looks for run.py in the current location (home), but run.py is inside app, so it cannot open it and prints an error starting with python3: can't open file '/home/mina/run.py'. The path in the message is where Python looked, which shows it did not search subfolders. Python exits with code 2 when it cannot open the file to run. command not found (127) means the program name itself was not found, and a command like cat that cannot find a file usually leaves 1, so they can be told apart. On macOS, a long Python path may appear in place of the leading python3:. If python3 main.py from an AI gives this error, check the path in the message and cd into the folder with the file first.`,code:`# ~/  ← current directory
# └── app/
#     └── run.py
# app/run.py contents:
#   print("running")
python3 run.py
echo $?`,choices:[`bash: run.py: command not found
127`,`running
0`,`python3: can't open file '/home/mina/run.py': [Errno 2] No such file or directory
1`,`python3: can't open file '/home/mina/run.py': [Errno 2] No such file or directory
2`],answer:`python3: can't open file '/home/mina/run.py': [Errno 2] No such file or directory
2`,choice_feedback:{"bash: run.py: command not found\n127":`Did you think the shell reports command not found even when only the file to run is missing?`,"실행\n0":`Did you think python3 searches subfolders of the current location to find and run run.py?`,"python3: can't open file '/home/mina/run.py': [Errno 2] No such file or directory\n1":`Did you think any command that fails to find a file exits with code 1?`}},"sh-errors-10@v1":{title:`Saving today's log entry`,prompt:`Choose every command that, placed in the blank and run, prints only the single line bash: logs/today.txt: No such file or directory. The shell is bash.`,hints:[`For each option, first decide whether the shell or the command itself opens the path logs/today.txt.`,`Remember that the name at the start of an error line tells you who raised it, and recall who opens a > destination and when.`],explanation:`The name at the start of an error line is whoever raised it. The shell opens a > destination before the command runs. The shell can create a new file but not the missing logs folder, so whether it is echo or grep, the command never runs and the shell prints the single line bash: logs/today.txt: No such file or directory. cat and python3 do run and fail when they try to open the file themselves, so they print their own errors starting with cat: or python3: can't open file. cd is also handled by the shell, but its message includes the command name, as in bash: cd:. So even when the same path appears, the leading name tells you what failed. In zsh on macOS, the shell's error appears in a different order, as in zsh: no such file or directory: logs/today.txt.`,code:`# ~/  ← current directory
# └── memo.txt
# memo.txt contents:
#   check stock
____`,choices:[`cat logs/today.txt`,`cd logs/today.txt`,`echo start > logs/today.txt`,`python3 logs/today.txt`,`grep stock memo.txt > logs/today.txt`],option_explanations:[`cat itself raises the error while opening the file, so cat: logs/today.txt: No such file or directory appears.`,`The error comes from cd, so cd: is attached, as in bash: cd: logs/today.txt: No such file or directory.`,`The shell can't create the output file without a logs folder, so it prints one bash: error line and echo never runs.`,`python3 runs but can't open the file to run, so an error starting with python3: can't open file appears.`,`The shell can't open the output destination, so grep never runs and only one bash: error line appears.`]},"sh-find-09@v1":{title:`Finding CSVs from the q1 folder`,prompt:`Choose what the screen shows when this command runs. sort orders the results by name.`,hints:[`First decide which folder the starting point .. is, and list what is under it.`,`Recall how deep find searches into subfolders and what each result path is built from.`],explanation:`.. is shop, one level above the current location q1. find searches every folder under the starting point shop, so it finds jan.csv in shop and feb.csv in q1. Result paths continue from the text given as the starting point, .., so they are ../jan.csv and ../q1/feb.csv. Even feb.csv in the current folder is reached from .., so it appears as ../q1/feb.csv, not ./feb.csv. If you need paths from the root /, give an absolute starting point such as ~/shop. Read the results this way when an AI suggests searching the parent folder with find .. -name ....`,code:`# ~/
# └── shop/
#     ├── jan.csv
#     ├── memo.txt
#     └── q1/  ← current directory
#         └── feb.csv
find .. -name "*.csv" | sort`,choice_feedback:{"../jan.csv":`Did you think find looks only at items directly inside the starting point?`,"../jan.csv\n./feb.csv":`Did you think files found in the current folder are shown with paths starting with ./?`,"/home/mina/shop/jan.csv\n/home/mina/shop/q1/feb.csv":`Did you think find always shows full paths from the root /?`}},"sh-find-10@v1":{title:`Emptying the web cache`,prompt:`You want to delete every file and folder inside cache but keep the cache folder itself. Choose every command that, placed in the blank, makes the whole screen three lines: ., ./cache, ./index.html.`,hints:[`For each option, mark whether the cache folder itself and the img folder are among the things deleted.`,`Recall whether find includes its starting point in the results, how many levels * expands, and how rm treats folders with and without -r.`],explanation:`The goal is to delete a.tmp, b.json, img and the c.png inside it while keeping cache. In rm -r cache/*, * expands to a.tmp, b.json and img directly under cache, and -r deletes img with everything inside, leaving an empty cache. find cache/img -delete also finds its starting point img, deleting c.png and img, and then find cache -type f -delete removes the two remaining files, with the same result. find cache -delete also finds its starting point cache, so after deleting the contents it deletes cache too. find cache -type f -delete alone removes only files and leaves an empty img folder, and rm cache/* without -r cannot delete img, prints an error and leaves img and c.png. Before deleting, run find cache without -delete first to see whether cache itself is in the list.`,code:`# ~/web/  ← current directory
# ├── index.html
# └── cache/
#     ├── a.tmp
#     ├── b.json
#     └── img/
#         └── c.png
____
find . | sort`,option_explanations:[`* expands to a.tmp, b.json and img, and rm -r deletes img with its contents, leaving an empty cache.`,`find also finds its starting point cache, so after deleting the contents it removes cache and ./cache is missing.`,`The first find deletes its starting point img too, and the second deletes the two remaining files, leaving an empty cache.`,`Without -r, the img folder cannot be deleted and an error appears, so img and its c.png remain.`,`-type f picks only files, deleting a.tmp, b.json and c.png, so the empty img folder remains as ./cache/img.`]},"sh-subst-09@v1":{title:`Storing the build number`,prompt:`Choose what the screen shows when these commands run in order. The shell is bash.`,hints:[`Compare how the first and third lines are written and what different meaning that gives the shell.`,`Recall the notation that stores a command's output in a variable, and where a name=value is used when another word follows it.`],explanation:`To store a command's output in a variable, wrap it in $( ). Written as num=cat build.txt, the shell treats num=cat as a variable attached only to the following command and tries to run build.txt as a command, printing bash: build.txt: command not found. A variable placed before a command applies only to that command and does not remain in the shell, so num is empty on the next line and Build: [] appears. num=$(cat build.txt) runs cat first and stores its output b204, so the last line is Build: [b204]. In zsh on macOS, the first error looks like zsh: command not found: build.txt. Deleting $( ) while editing an AI-generated script produces this kind of command not found.`,code:`# ~/  ← current directory
# └── build.txt
# build.txt contents:
#   b204
num=cat build.txt
echo "Build: [$num]"
num=$(cat build.txt)
echo "Build: [$num]"`,choices:[`Build: [cat build.txt]
Build: [b204]`,`Build: [b204]
Build: [b204]`,`bash: build.txt: command not found
Build: []
Build: [b204]`,`bash: build.txt: command not found
Build: [cat]
Build: [b204]`],answer:`bash: build.txt: command not found
Build: []
Build: [b204]`,choice_feedback:{"번호: [cat build.txt]\n번호: [b204]":`Did you think everything after =, including the space, becomes the value of num?`,"번호: [b204]\n번호: [b204]":`Did you think writing a command after = without $( ) stores its output?`,"bash: build.txt: command not found\n번호: [cat]\n번호: [b204]":`Did you think num=cat stays in the shell even though the command failed?`}},"sh-subst-10@v1":{title:`Printing the store list`,prompt:`Choose every command that, placed in the blank, prints Gangnam, Mapo and Jongno as three lines, one per line.`,hints:[`For each option, note whether the final printing command (echo, printf, cat) receives separate arguments or piped content, and how many.`,`Recall how an unquoted $( ) result and the text xargs passes are split into arguments, and how echo and printf print several arguments.`],explanation:`$(cat stores.txt) is replaced by the three-line output, with only the final newline removed. Wrapped in double quotes, it reaches echo as one value containing newlines, so the three lines print as they are. Without quotes it splits at the newlines into three arguments; echo joins its arguments with single spaces on one line, while printf '%s\\n' repeats its format for each argument and prints one per line. xargs also runs echo once with the names as arguments, giving one line. Piped into cat, the text is printed exactly as received. If echo $(cat list) in an AI-generated script merges several lines into one, add double quotes.`,code:`# ~/  ← current directory
# └── stores.txt
# stores.txt contents:
#   Gangnam
#   Mapo
#   Jongno
____`,option_explanations:[`Without quotes the three lines split into three arguments, and echo joins them with spaces: Gangnam Mapo Jongno on one line.`,`printf repeats its format for each of the three split arguments, so the names print one per line.`,`xargs runs a single echo with all three names as arguments, so Gangnam Mapo Jongno appears on one line.`,`The double quotes pass one value containing the newlines, so the three names print one per line as they are.`,`cat prints the piped text exactly as received, so the three lines appear unchanged.`]},"sh-redirect-10@v1":{title:`Weekly total report`,prompt:`Choose what the screen shows when these commands run in order.`,hints:[`Check what report.txt holds right after the first line finishes, and whether week2.txt exists in the starting state.`,`Recall whether the shell handles > before or after the command runs, and which stream cat sends its error message to.`],explanation:`The shell handles > report.txt before running cat, which empties report.txt. Then cat cannot find week2.txt and prints an error; the error message goes to standard error, so > does not redirect it and it appears on screen right away. cat produced no normal output, so report.txt stays empty, and after echo prints Report:, the last cat shows nothing. A failed command does not undo >, so last week total 120 is already gone, and the error message neither lands in the file nor disappears from the screen. To protect the old contents, write the result to another file first, check it, then swap it in with mv.`,code:`# ~/sales/  ← current directory
# └── report.txt
# report.txt contents:
#   last week total 120
cat week2.txt > report.txt
echo "Report:"
cat report.txt`,choices:[`cat: week2.txt: No such file or directory
Report:
last week total 120`,`cat: week2.txt: No such file or directory
Report:`,`Report:
cat: week2.txt: No such file or directory`,`Report:`],answer:`cat: week2.txt: No such file or directory
Report:`,choice_feedback:{"cat: week2.txt: No such file or directory\n보고서:\n지난주 합계 120":`Did you think > is skipped when the command fails, so report.txt stays as it was?`,"보고서:\ncat: week2.txt: No such file or directory":`Did you think > also puts the error message into report.txt?`,"보고서:":`Did you think a command with > shows no error message on screen either?`}},"sh-redirect-11@v1":{title:`Morning check log`,prompt:`This check command prints am.txt and pm.txt in sequence. pm.txt does not exist yet. The result line and the error message must both appear on screen and also remain in run.log as they are, and the last command shows the final line of run.log. Choose every command that, placed in the blank, achieves this.`,hints:[`For each option, follow separately where the result line and the error message go: the screen, the pipe or run.log.`,`Recall which stream a pipe carries and in which order redirections are applied.`],explanation:`The goal is for the result line and the error message to appear on screen and also remain in run.log. A pipe carries only standard output, so in cat am.txt pm.txt | tee run.log the error skips tee, shows only on screen, and run.log keeps just the result line. Putting 2>&1 before the pipe sends the error into the same pipe as standard output, so tee writes both lines to the screen and to run.log. > run.log 2>&1 collects both lines in the file but shows nothing on screen, so adding cat run.log afterwards gives the same result. 2> run.log sends only the error to the file, so the result line is not logged, and the error message does not appear on screen while it runs. Commands an AI gives, such as python3 train.py 2>&1 | tee train.log, take exactly this form.`,code:`# ~/check/  ← current directory
# └── am.txt
# am.txt contents:
#   morning check passed
____
tail -n 1 run.log`,option_explanations:[`Both the result and the error go only to run.log, so the screen shows just one line: the error, run.log's last line, via tail.`,`2>&1 puts the error into the pipe too, so tee shows the result and the error on screen and writes both to run.log.`,`The error bypasses the pipe and only shows on screen, so run.log keeps just the result line, which is also its last line.`,`Both streams are collected in run.log, then cat shows the result and the error in turn, giving the three target lines.`,`While it runs the screen shows only the result line, and the error goes only to run.log, so the result line is not logged.`]},"sh-chain-10@v1":{title:`Reading the theme setting`,prompt:`Choose what the screen shows when this command runs.`,hints:[`Follow the three commands in order and mark whether each one runs and, if it runs, whether it succeeds.`,`Recall the condition under which || runs the next command, and where a failed command's error message appears.`],explanation:`my.cfg does not exist, so the first cat fails and its error message appears on screen. || runs the next command only when the previous one failed, so cat team.cfg runs and prints theme=dark. That cat succeeded, and || looks at the result of what came just before it, so the echo on the second line is skipped. The || at the end of the first line only continues the command onto the second line. || does not hide error messages, and one failure does not make every later fallback run. A line from an AI such as cat config || echo default means: run the next one only if the previous one failed.`,code:`# ~/app/  ← current directory
# └── team.cfg
# team.cfg contents:
#   theme=dark
cat my.cfg || cat team.cfg ||
  echo "default settings"`,choices:[`theme=dark`,`cat: my.cfg: No such file or directory
theme=dark
default settings`,`cat: my.cfg: No such file or directory`,`cat: my.cfg: No such file or directory
theme=dark`],answer:`cat: my.cfg: No such file or directory
theme=dark`,choice_feedback:{"theme=dark":`Did you think that when the command after || runs instead, the earlier command's error message is not shown?`,"cat: my.cfg: No such file or directory\ntheme=dark\n기본 설정":`Did you think one failure on the line makes every later || command run?`,"cat: my.cfg: No such file or directory":`Did you think || works like && and skips the next command when the previous one fails?`}},"sh-chain-11@v1":{title:`Creating document files`,prompt:`Choose what the screen shows when these commands run in order. The shell is bash.`,hints:[`First check whether cd succeeds on each of the two lines, then follow whether the rest of that line runs and in which folder.`,`Recall how && and ; each look at the previous command's result, and what happens to the current location when cd fails.`],explanation:`On the first line, cd doc fails because there is no doc folder, and an error message appears. && blocks only the echo 1 > a.md right after it, so a.md is not created. ; works like a line break, so echo 2 > b.md runs regardless of what happened before, and since the failed cd left the location unchanged, b.md is created in proj. On the second line, cd docs succeeds and moves into docs, then c.md is created, and the echo after ; also creates d.md in the new location, docs. So proj has b.md, docs and main.py, and docs has c.md and d.md. In a one-liner from an AI such as cd folder && command ; command, the part after ; runs in the original location even if cd fails. In zsh on macOS, the first error looks like cd: no such file or directory: doc.`,code:`# ~/proj/  ← current directory
# ├── docs/
# └── main.py
cd doc && echo 1 > a.md ; echo 2 > b.md
cd docs && echo 3 > c.md ; echo 4 > d.md
cd ~/proj
ls
ls docs`,choice_feedback:{"bash: cd: doc: No such file or directory\ndocs  main.py\nc.md  d.md":`Did you think that when the command before && fails, everything after ; on the same line is skipped too?`,"bash: cd: doc: No such file or directory\na.md  b.md  docs  main.py\nc.md  d.md":`Did you think the command after && still runs in the original location even when cd fails?`,"bash: cd: doc: No such file or directory\nb.md  d.md  docs  main.py\nc.md":`Did you think the command after ; runs in the location where the line started, not where cd moved to?`}},"sh-words-10@v1":{title:`Checking memo file names`,prompt:`You want to see the two file names in the memo folder, one per line. Choose every option that, placed in the blank, prints the two lines File: a b.txt and File: c.txt in that order.`,hints:[`For each option, first count how many values the for list is split into.`,`Recall how the shell splits a for list, and what quotes, \\ and * do to spaces.`],explanation:`for repeats once for each value the shell splits the list into. *.txt expands to a b.txt and c.txt before the loop runs, and an expanded name stays one value even with a space, so the two lines print as they are. "a b.txt" c.txt and a\\ b.txt c.txt also protect the space with quotes or \\, so a b.txt is one value and the same two lines appear. Writing the names bare splits them at the space, so a and b.txt are repeated separately, and wrapping the whole list in one pair of quotes leaves a single value, printing only the one line File: a b.txt c.txt. A loop from an AI such as for f in *.csv handles names with spaces one value at a time.`,code:`# ~/memo/  ← current directory
# ├── a b.txt
# └── c.txt
for f in ____; do
  echo "File: $f"
done`,option_explanations:[`It splits at spaces into three values, a, b.txt and c.txt, so File: prints three times and a b.txt breaks in two.`,`* expands to a b.txt and c.txt, and an expanded name stays one value even with a space, so two lines appear.`,`\\ protects the space, so a b.txt is one value and c.txt the next, and the two lines appear in order.`,`The quotes group the whole list into one value, so only the single line File: a b.txt c.txt appears.`,`The quoted a b.txt is one value and c.txt the next, so the two lines appear in order.`]},"sh-words-11@v1":{title:`Joining monthly sales files`,prompt:`You want to print the contents of jan.csv and feb.csv in sequence, January first. Choose every option that, placed in the blank, prints Jan,120 and then Feb,90. The shell is bash.`,hints:[`For each option, write down how many names the shell passes to cat and in what order.`,`Recall how an unquoted variable, * and braces each produce names and in what order they list them.`],explanation:`The goal is for cat to receive the two names jan.csv and feb.csv in that order. An unquoted $files is split again at spaces, so it becomes exactly those two names and the output matches. The splitting that would cause trouble if the variable held one file name with a space here builds a list of names instead. {jan,feb}.csv also produces jan.csv and feb.csv in the order written. *.csv, by contrast, expands in name order, so feb.csv comes first, and "$files" turns the whole value into one name, which cat cannot find. Braces inside quotes are not expanded either. Quote a variable as "$var" when passing one name, and leave the quotes off only when you mean to split it into several names. The default zsh on macOS does not split unquoted variables into words, so $files would be passed as one name there.`,code:`# ~/sales/  ← current directory
# ├── feb.csv
# └── jan.csv
# feb.csv contents:
#   Feb,90
# jan.csv contents:
#   Jan,120
files="jan.csv feb.csv"
cat ____`,option_explanations:[`Without quotes the value splits at the space into jan.csv and feb.csv, and cat prints both files in that order.`,`* expands in name order to feb.csv, jan.csv, so the Feb line comes before the Jan line.`,`The braces produce jan.csv and feb.csv in the order written, so the Jan and Feb lines appear in turn.`,`The whole value becomes one argument, so only an error appears: cat cannot find a file named jan.csv feb.csv.`,`Braces inside quotes are not expanded, so only an error appears: cat cannot find {jan,feb}.csv.`]},"sh-files-10@v1":{title:`Tidying the desk folder`,prompt:`Choose what the final ls shows after these commands run in order.`,hints:[`For each deleting line, first check whether the target is a file or a folder and, if a folder, whether it is empty.`,`Recall which kinds of targets rmdir and rm can each delete.`],explanation:`rmdir deletes only empty folders. empty is empty, so it is deleted, but draft contains idea.txt, so rmdir draft prints a Directory not empty error and leaves the folder alone (the wording differs a little between macOS and Linux). One failed line does not stop the next, so rm plan.txt deletes plan.txt. That leaves draft and memo.txt for ls. rmdir does not move files out of a folder, and it does not delete a folder that is not empty. To delete the files inside as well you would use rm -r draft, which cannot be undone, so using rmdir when cleaning up after emptying a folder keeps you from accidentally deleting leftover files.`,code:`# ~/desk/  ← current directory
# ├── draft/
# │   └── idea.txt
# ├── empty/
# ├── memo.txt
# └── plan.txt
rmdir empty
rmdir draft
rm plan.txt
ls`,choice_feedback:{"memo.txt":`Did you think rmdir deletes a folder along with the files inside it?`,"draft  empty  memo.txt":`Did you think rmdir cannot delete a folder, empty or not?`,"idea.txt  memo.txt":`Did you think rmdir moves the files inside to the current location while deleting the folder?`}},"sh-files-11@v1":{title:`Swapping two config files`,prompt:`You want to swap the contents of live.cfg and test.cfg. When done, live.cfg must contain server=test, test.cfg must contain server=live, and no other file may remain. Use all three lines once each and stack them in the order they run.`,hints:[`When each mv runs, check whether a file already exists at the target name and, if so, what happens to its contents.`,`Recall how mv behaves when moving to a name that already exists and to a name that does not.`],explanation:`If a file already exists at the target name, mv overwrites it without asking and the original contents are lost, so one of the two names must be freed first. First, mv test.cfg tmp.cfg moves server=test to the unused name tmp.cfg, freeing the test.cfg slot; mv live.cfg test.cfg puts server=live there; and mv tmp.cfg live.cfg renames the temporary file to live.cfg. The last mv moves tmp.cfg, so no temporary file is left over. Moving live.cfg to test.cfg first overwrites server=test so it survives nowhere, and trying to move tmp.cfg first fails because that file does not exist yet. Swapping two names takes a third name.`,code:`# ~/conf/  ← current directory
# ├── live.cfg
# └── test.cfg
# live.cfg contents:
#   server=live
# test.cfg contents:
#   server=test`},"sh-env-10@v1":{title:`Running the report tool`,prompt:`In the tree, * after a name marks it as executable. Choose what the screen shows when these commands run in order.`,hints:[`Check which folders the shell searches for the name report, and in what order.`,`Recall that PATH is a list of folder paths joined with :, and how the shell scans that list.`],explanation:`A bare report is looked up not in the current folder but in the folders listed in PATH. The export line put $HOME/old at the front of PATH, followed by $HOME/new, and the shell searches from the front and runs the first match, so old/report runs and Report v1 appears. new/report never gets its turn, and even when the same name exists in several folders, only one runs. Programs in folders on PATH run by name alone, without ./. To use the new version, put $HOME/new at the front of the list. When an old tool runs instead of one you just installed, which report shows which folder's copy is used.`,code:`# ~/  ← current directory
# ├── new/
# │   └── report*
# └── old/
#     └── report*
# new/report contents:
#   #!/bin/bash
#   echo "Report v2"
# old/report contents:
#   #!/bin/bash
#   echo "Report v1"
export PATH="$HOME/old:$HOME/new:$PATH"
report`,choices:[`Report v2`,`Report v1`,`Report v1
Report v2`,`bash: report: command not found`],answer:`Report v1`,choice_feedback:{"보고서 2판":`Did you think folders listed later in PATH are used before earlier ones?`,"보고서 1판\n보고서 2판":`Did you think that when several PATH folders contain a program with the same name, they all run in turn?`,"bash: report: command not found":`Did you think programs in folders on PATH also need a path such as ./ to run?`}},"sh-text-10@v1":{title:`Querying the gate log`,prompt:`gate.log is an entry log recorded in time order. Choose every command that, placed in the blank, prints just the two lines IN park and IN choi, in that order.`,hints:[`For each option, first write down the lines the command before the pipe passes on, then follow which of them the next command keeps.`,`Recall which lines grep -v keeps, and which end of its input head and tail each keep.`],explanation:`The command after a pipe receives only the lines the previous command passed on, not the file. When grep IN passes the four IN lines, tail -n 2 keeps the last two, IN park and IN choi, and grep -v OUT passes the same four lines without OUT, so the result is the same. Swapping the order and running tail -n 2 first leaves only IN choi from the last two lines, OUT lee and IN choi. In this file the last three lines contain both IN lines, so grep after tail -n 3 gives the same two target lines. head -n 2 keeps the first two, IN kim and IN lee. To avoid counting how many lines to cut for each data set, filter with grep first and then cut with tail.`,code:`# ~/gate/  ← current directory
# └── gate.log
# gate.log contents:
#   IN kim
#   OUT kim
#   IN lee
#   IN park
#   OUT lee
#   IN choi
____`,option_explanations:[`grep passes the four IN lines and tail keeps the last two of them, IN park and IN choi.`,`Of the last two lines, OUT lee and IN choi, only the IN line remains, so just IN choi appears.`,`Of the last three lines, IN park, OUT lee and IN choi, only the IN lines remain, giving the two target lines.`,`The lines without OUT are the four IN lines, and tail keeps the last two, giving the same two lines.`,`It keeps the first two of the four IN lines, so IN kim and IN lee appear.`]},"sh-path-10@v1":{title:`Listing from inside the blog folder`,prompt:`You start in the home folder (~, full path /home/mina). Choose what the screen shows when these commands run in order.`,hints:[`After each command, write down which folder in the tree is the current location.`,`A path given to cd moves one level for each name separated by /, and .. also counts as one level. Count how many levels each of the two cd commands moves.`],explanation:`cd blog/posts enters the two folders joined by / in one go, so the current location becomes /home/mina/blog/posts. In the next cd .., .. is the folder one level above the current location, so it moves up from posts to blog. .. does not undo the whole previous cd command, so it goes up only one level even though two levels were entered at once. So ls shows drafts and posts inside blog, and pwd prints the full path from the root /, /home/mina/blog. Reading .. as the current folder (.) makes it look as if you stayed in posts, and thinking pwd shows only the folder name leads to choosing blog for the last line. If an AI tells you to enter several levels at once, such as cd project/src, a following cd .. leaves you in the folder just above (project), not where you started; to go straight home, use a path that starts from home, such as cd ~.`,code:`# ~/  ← current directory
# └── blog/
#     ├── drafts/
#     └── posts/
#         └── hello.md
cd blog/posts
cd ..
ls
pwd`,choice_feedback:{"blog\n/home/mina":`Did you think cd .. undoes the whole previous cd command and returns to the starting home folder?`,"hello.md\n/home/mina/blog/posts":`Did you think .. means the current folder, so cd .. leaves the location unchanged?`,"drafts  posts\nblog":`Did you think pwd shows only the name of the current folder?`}},"sh-path-11@v1":{title:`Looking inside the venv folder`,prompt:`Choose what the screen shows when these commands run in order in the app folder, where the virtual environment folder .venv was created.`,hints:[`For each of the three commands, write down the current location and the names ls would show there.`,`Recall how ls without options treats entries whose names start with ., and apply that rule to each name in the tree.`],explanation:`.venv starts with ., so it is a hidden folder, and the first ls without options shows only main.py. Hidden only means ls leaves the name out of its listing; the folder is still there, so cd .venv can enter it and prints nothing when the move succeeds. The ls after that shows bin inside .venv. Whether an entry is hidden depends on whether its own name starts with .; being inside a hidden folder does not make it hidden. Treating a folder missing from ls as nonexistent leads to choosing the cd error, and thinking everything inside a hidden folder is hidden too leads to missing bin. Even if a hidden folder such as a .venv made by following an AI's instructions doesn't show in ls, you can enter it by typing its name or check it with ls -a.`,code:`# ~/app/  ← current directory
# ├── .venv/
# │   └── bin/
# └── main.py
ls
cd .venv
ls`,choice_feedback:{".venv  main.py\nbin":`Did you think ls without options also shows folders whose names start with .?`,"main.py\nbash: cd: .venv: No such file or directory\nmain.py":`Did you think a hidden folder that ls doesn't show is the same as missing, so cd can't enter it?`,"main.py":`Did you think everything inside a hidden folder is also hidden and doesn't appear in ls?`}},"sh-env-11@v1":{title:`Preparing the stamp tool`,prompt:`In the tree, * after a name marks it as executable, and a command named stamp exists only in ~/apps. You want to run ~/apps/stamp by name alone. Choose every line that, placed in the blank, makes the whole screen the two lines stamped and meeting at 3.`,hints:[`For each option, first write down the list of folders where the shell will look for stamp and cat.`,`A bare command name is looked up in the folders joined with : in PATH. Also recall whether $HOME and $PATH are replaced by their values inside each kind of quote.`],explanation:`Bare stamp and cat are looked up, from the front, in the folders joined with : in PATH. "$HOME/apps:$PATH" puts apps first and keeps the original list after it, so both commands are found; appending at the end as in "$PATH:$HOME/apps" also works, because none of the earlier folders has stamp, so it is found in apps at the end. Writing only "$HOME/apps" discards the original list, so stamp runs but cat gives command not found. Inside single quotes, $HOME and $PATH stay as literal text, so neither command is found, and each PATH entry is used as a folder, so the file path $HOME/apps/stamp does not let stamp be found. If :$PATH is missing when an AI's install guide tells you to change PATH, even basic commands such as ls and cat can't be found.`,code:`# ~/  ← current directory
# ├── apps/
# │   └── stamp*
# └── memo.txt
# apps/stamp contents:
#   #!/bin/bash
#   echo "stamped"
# memo.txt contents:
#   meeting at 3
____
stamp
cat memo.txt`,option_explanations:[`The original list is gone and only apps remains, so stamp runs but cat gives command not found.`,`apps goes first and the original list stays after it, so both stamp and cat are found and the two lines appear.`,`In single quotes $HOME and $PATH stay literal, so both stamp and cat give command not found.`,`PATH entries are treated as folders and stamp is searched inside one, so stamp is not found and only cat runs.`,`Even appended at the end, apps is where stamp is found since no other folder has it, and cat also runs.`]},"sh-env-12@v1":{title:`Preparing database connection settings`,prompt:`In a new terminal where DB_HOST and DB_PORT do not exist yet, choose what the screen shows when these commands run in order.`,hints:[`For each command, use two columns to record whether DB_HOST and DB_PORT exist in the shell and whether they are marked to be passed to programs run later.`,`set -a turns automatic export on, and set +a turns it off. Check whether automatic export was on at the moment each variable was created.`],explanation:`Running source .env with automatic export turned on by set -a creates DB_HOST from the file and exports it. DB_PORT, created after set +a turned automatic export off, exists only inside the shell, so it is not passed to python3 conn.py, and os.getenv without a default returns None. So conn.py prints db.local and None on separate lines. The echo, whose values the shell fills in itself, sees both variables and prints [db.local] [5432]. set -a automatically exports only the variables created while it is on, so a variable created after turning it off must be exported directly, as in export DB_PORT=5432. If a program doesn't receive a setting you added after loading .env as an AI guide suggested, first check whether that setting was exported.`,code:`# ~/shop/  ← current directory
# ├── .env
# └── conn.py
# .env contents:
#   DB_HOST=db.local
# conn.py contents:
#   import os
#   print(os.getenv("DB_HOST"))
#   print(os.getenv("DB_PORT"))
set -a
source .env
set +a
DB_PORT=5432
python3 conn.py
echo "[$DB_HOST] [$DB_PORT]"`,choice_feedback:{"db.local\n5432\n[db.local] [5432]":`Did you think variables created after set +a are also exported automatically?`,"None\nNone\n[db.local] [5432]":`Did you think variables read with source are not exported even when set -a is on?`,"db.local\nNone\n[db.local] []":`Did you think a variable that isn't exported is also empty in the shell's own echo?`}},"sh-subst-11@v1":{title:`Reading manuscript chapters in order`,prompt:`order.txt lists the names of the chapter files to read in sequence. Choose what the screen shows when this command runs.`,hints:[`First write down the text that cat order.txt before the pipe passes on, then write as one line the command xargs builds and runs from that text.`,`Recall in what form xargs passes piped text to the next command, and in what order cat opens several file names it receives.`],explanation:`cat order.txt before the pipe passes the two lines ch3.txt and ch1.txt. xargs attaches the received text as arguments to the next command and runs cat ch3.txt ch1.txt, and cat opens its argument files in the order given, showing Chapter three, then Chapter one. Without xargs, cat would just print the piped name text without opening any file. Sorting by name happens when the shell expands *, so the list file's order is kept, and both names become arguments, so not only the first one is opened. ch2.txt, which is not in order.txt, is not opened. A list file together with xargs is how you read manuscripts or logs in a fixed order.`,code:`# ~/book/  ← current directory
# ├── ch1.txt
# ├── ch2.txt
# ├── ch3.txt
# └── order.txt
# ch1.txt contents:
#   Chapter one
# ch2.txt contents:
#   Chapter two
# ch3.txt contents:
#   Chapter three
# order.txt contents:
#   ch3.txt
#   ch1.txt
cat order.txt | xargs cat`,choices:[`ch3.txt
ch1.txt`,`Chapter three
Chapter one`,`Chapter one
Chapter three`,`Chapter three`],answer:`Chapter three
Chapter one`,choice_feedback:{"ch3.txt\nch1.txt":`Did you think cat still prints the piped name text as it is, even through xargs?`,"첫째 장\n셋째 장":`Did you think xargs sorts the received names in name order, like *?`,"셋째 장":`Did you think xargs passes only the name on the first line as an argument?`}},"sh-subst-12@v1":{title:`Finding orders for the picked store`,prompt:`You want to see only the order lines for the store listed in pick.txt. Choose every command that, placed in the blank, prints the two lines mapo 5 boxes and mapo 1 box, in that order.`,hints:[`For each option, write down separately what grep receives as the word to search for and what it receives as the content to search in.`,`A pipe passes the previous command's output as content, while arguments say what to process. Also recall what $( ) is replaced by in place.`],explanation:`grep uses its first argument as the word to search for, then reads the files given after it, or, if there are none, searches the piped content. $(cat pick.txt) is replaced by pick.txt's content, mapo, so with or without double quotes it becomes grep mapo orders.txt and the two lines containing mapo appear. In cat orders.txt | grep "$(cat pick.txt)" the search word is also mapo and the content comes through the pipe, giving the same two lines. By contrast, cat pick.txt | grep orders.txt uses the text orders.txt as the search word and the piped mapo as the content, so nothing appears. grep pick.txt orders.txt also only searches for the text pick.txt and never opens that file. The rule that a pipe passes content while arguments name what to process applies to grep as well.`,code:`# ~/  ← current directory
# ├── orders.txt
# └── pick.txt
# orders.txt contents:
#   gangnam 3 boxes
#   mapo 5 boxes
#   jongno 2 boxes
#   mapo 1 box
# pick.txt contents:
#   mapo
____`,option_explanations:[`$(cat pick.txt) becomes mapo, giving grep mapo orders.txt, so the two lines containing mapo appear.`,`The search word is mapo from $( ), searched in orders.txt's content from the pipe, giving the same two lines.`,`It searches for the text orders.txt in the single piped line mapo, so nothing appears.`,`Even without quotes, $( ) becomes the single word mapo, giving the same two lines as grep mapo orders.txt.`,`It searches orders.txt for the text pick.txt, so no line matches and nothing appears.`]},"sh-text-11@v1":{title:`Filtering error lines with line numbers`,prompt:`You want to see the ERROR lines in app.log that are not timeouts, together with their line numbers in app.log. Choose every command that, placed in the blank, prints only the two lines 2:ERROR disk full and 6:ERROR auth denied.`,hints:[`For each option, write down the lines the command before the pipe passes on, numbers included, then follow what the grep after it keeps or adds.`,`Recall the numbers -n adds and the lines -v keeps, and consider whether the grep after the pipe receives the original file or the lines passed on by the previous command.`],explanation:`grep -n numbers the lines of whatever it reads. When it reads the file directly, these are the original file's line numbers, but a grep after a pipe receives only the lines passed on by the previous command, not the original file, so it counts those lines from 1. grep -n ERROR app.log reads app.log directly, so it adds the original numbers 2, 4 and 6 to the ERROR lines, and the following grep -v timeout removes line 4, leaving the two target lines. grep -vn timeout app.log also reads app.log directly and adds original numbers to the lines without timeout, and the following grep ERROR keeps only the ERROR lines among them, giving the same result. If you swap the order and remove the timeout line first, grep -n after the pipe receives only five lines and numbers the auth denied line 5, not 6. Running grep -vn again on numbered lines stacks numbers like 1:2:, and plain grep timeout keeps only the line you meant to remove. When you need the original file's line numbers, put -n on the grep that reads the file directly.`,code:`# ~/  ← current directory
# └── app.log
# app.log contents:
#   INFO start
#   ERROR disk full
#   WARN slow
#   ERROR timeout db
#   INFO retry
#   ERROR auth denied
____`,option_explanations:[`grep -n reading app.log adds 2, 4 and 6, and the grep -v after it removes line 4, leaving the two target lines.`,`The timeout line is removed first, so grep -n receives five lines and numbers the auth denied line 5 instead of 6.`,`The second grep -n numbers the lines it receives again, stacking numbers as in 1:2:ERROR disk full.`,`It reads app.log directly, numbers the lines without timeout, then keeps only the ERROR lines: the same two lines.`,`Of the three numbered ERROR lines, only the one with timeout remains, so the single line 4:ERROR timeout db appears.`]},"sh-text-12@v1":{title:`Amounts of failed orders`,prompt:`The fields in orders.csv are order number, store, status and amount, and the five lines shown are the whole file. You want to see only the amounts of orders whose status is FAIL, one per line, smallest first. Choose every command that, placed in the blank, prints 800, 1200 and 15000 in that order.`,hints:[`For each option, follow the pipeline one stage at a time and write down what text remains on each line after every stage.`,`grep selects lines, and cut -d, -f keeps only the field with that number after splitting on commas. Also recall how sort compares numbers.`],explanation:`grep FAIL orders.csv selects the three lines whose status is FAIL, cut -d, -f4 keeps only the fourth comma-separated field, the amount, and sort -n orders them by numeric size as 800, 1200, 15000. grep -v OK also removes the two lines whose status is OK, leaving the three FAIL lines, so the result is the same. Extracting the amount field with cut first removes the status field, so the following grep FAIL has no lines to select and nothing appears. Field numbers start at 1, so -f3 is the status field and prints FAIL three times, and sort without options compares text, giving 1200, 15000, 800. Selecting lines by condition first, then extracting the needed field, then sorting numerically is the basic flow for pulling the values you want from table-shaped records.`,code:`# ~/  ← current directory
# └── orders.csv
# orders.csv contents:
#   101,mapo,FAIL,1200
#   102,gangnam,OK,30000
#   103,jongno,FAIL,800
#   104,mapo,OK,500
#   105,gangnam,FAIL,15000
____`,option_explanations:[`After keeping only the amount field, no line contains FAIL, so grep passes nothing on and the screen stays empty.`,`The amounts are extracted correctly but sorted as text, giving the order 1200, 15000, 800.`,`It takes the fourth-field amounts from the three FAIL lines and sorts them by size: 800, 1200, 15000.`,`-f3 extracts the third field, the status, so FAIL appears three times.`,`The lines without OK are the three FAIL lines, so sorting their fourth-field amounts numerically gives the same three lines.`]},"sh-find-11@v1":{title:`Finding report files by name pattern`,prompt:`Choose what the screen shows when this command runs. sort orders the results by name.`,hints:[`Mark every name in the tree that matches the pattern report*, and check whether each one falls within the range find examines.`,`Recall where the range find examines starts and ends, and what each result path is built from.`],explanation:`find examines everything from the starting point report itself down through every folder below it. The starting folder report also matches report*, so report appears on the first line, and report_dec.csv inside old and report_jan.csv directly below also match. Results are paths continued from the starting point report, so they appear as report/old/report_dec.csv and report/report_jan.csv. memo.txt and old do not match the pattern and are left out. Assuming the starting point isn't examined leads to dropping the report line, and assuming find looks only one level down like ls leads to missing the file inside old. When a name pattern overlaps the starting folder's name and you want only files, add -type f.`,code:`# ~/  ← current directory
# └── report/
#     ├── memo.txt
#     ├── old/
#     │   └── report_dec.csv
#     └── report_jan.csv
find report -name "report*" | sort`,choice_feedback:{"report/old/report_dec.csv\nreport/report_jan.csv":`Did you think find doesn't test the starting point report itself against -name?`,"report/report_jan.csv":`Did you think find, like ls, looks only at items directly under the starting point?`,"report\nreport_dec.csv\nreport_jan.csv":`Did you think find shows only the names of what it finds, without paths?`}},"sh-find-12@v1":{title:`Finding farm records as full paths`,prompt:`The home folder (~) is /home/mina, and the tree shows the whole home folder. You want to see the .csv files under farm as full paths from the root /. Choose every command that, placed in the blank, prints the two lines /home/mina/farm/fruit.csv and /home/mina/farm/old/veg.csv.`,hints:[`For each option, first write down what text the starting point find receives becomes after the shell processes it.`,`find builds each result from the text it received as the starting point. Also recall when ~ is replaced and with what.`],explanation:`find builds each result from the text it received as the starting point. The shell replaces an unquoted ~ with the home path /home/mina before running the command, so find ~/farm receives /home/mina/farm and the results are paths from the root /; writing /home/mina/farm directly gives the same. find ~ searches everything under home, but this home has no .csv outside farm, so the same two lines appear. By contrast, starting from a relative path such as farm or ./farm makes the results start with that text too, as in farm/fruit.csv or ./farm/fruit.csv. When you need full paths to paste a found path into another program or setting, give a starting point that begins with ~ or /.`,code:`# ~/  ← current directory
# └── farm/
#     ├── fruit.csv
#     └── old/
#         └── veg.csv
____`,option_explanations:[`It starts from the relative path farm, so the results also begin with farm, as in farm/fruit.csv and farm/old/veg.csv.`,`The shell turns ~ into /home/mina before passing it on, so the two results start from /home/mina/farm.`,`Results continue from the received text ./farm, so the two lines start with ./, as in ./farm/fruit.csv.`,`The starting point is written from the root /, so the two results also start from /home/mina/farm.`,`It searches all of home, /home/mina, but there is no .csv outside farm, so the same two lines appear.`]},"sh-errors-11@v1":{title:`Saving the sales report`,prompt:`You tried to save March sales to report.txt with make.py in the sales folder and then check it. Instead, an IndexError: list index out of range traceback from line 2 of make.py appeared, followed by cat: report.txt: No such file or directory. Choose the line to fix so that the screen shows only the single line March sales 4500.`,hints:[`First check which error the last line of the traceback names, and what the line of make.py where it happened was trying to take out.`,`Recall what sys.argv holds. When there are several errors, an earlier one can cause a later one.`],explanation:`Read a traceback from its last line. IndexError: list index out of range means the code tried to take a position that isn't in the list, and the File "/home/mina/sales/make.py", line 2 entry and code line above it show that it stopped at out = open(sys.argv[1], "w"). sys.argv[0] is the file name and the command-line arguments start at sys.argv[1], but line 9 only says python3 make.py with no argument, so sys.argv[1] does not exist. So make.py stopped before creating report.txt, and the cat error on line 10 is only a consequence. Changing line 9 to python3 make.py report.txt makes make.py write March sales 4500 to report.txt, and cat shows that one line. A traceback from line 2 of make.py means make.py ran after moving into sales, so the move on line 8 succeeded, and fixing the cat error that appeared last still wouldn't create the file. When there are several errors, start with the traceback at the top.`,code:`# ~/  ← current directory
# └── sales/
#     └── make.py
# sales/make.py contents:
#   import sys
#   out = open(sys.argv[1], "w")
#   out.write("March sales 4500\\n")
cd sales
python3 make.py
cat report.txt`,choice_feedback:{8:`Did you think cat couldn't find report.txt because moving into sales made make.py create the file somewhere else?`,10:`Did you think the cat error that appeared last is the problem, so the file name cat reads must change?`}},"sh-errors-12@v1":{title:`Exit codes of the tax rate tool`,prompt:`The files shown are all there is. Choose what the screen shows when these commands run in order.`,hints:[`For each run, separate how far it got: whether Python found the file to run, and whether the code in that file ran.`,`Recall the exit code left when Python stops while opening the file to run, and when the program's own code stops with an error.`],explanation:`2> /dev/null discards only the error message and leaves the exit code as it is. On the first line, there is no tax.py in the current location shop, so python3 cannot open the file to run, leaving 2. On the third line, tools/tax.py is found and the program runs, but its open("rate.txt") tries to open a missing file and stops with a FileNotFoundError traceback, leaving 1. Both are No such file or directory errors, but in the first Python could not find the file to run, while in the second the running program could not find a file to read. 127 is the code for when the shell cannot find the python3 command itself, so it does not appear here. Even in a log with messages hidden, the exit code tells you at which stage a run stopped.`,code:`# ~/shop/  ← current directory
# └── tools/
#     └── tax.py
# tools/tax.py contents:
#   rate = open("rate.txt").read()
#   print("Tax rate", rate)
python3 tax.py 2> /dev/null
echo "first run $?"
python3 tools/tax.py 2> /dev/null
echo "second run $?"`,choices:[`first run 127
second run 1`,`first run 2
second run 2`,`first run 2
second run 1`,`first run 1
second run 1`],answer:`first run 2
second run 1`,choice_feedback:{"첫 실행 127\n둘째 실행 1":`Did you think that when python3 can't find the file to run, it ends with 127, the same as the shell not finding a command?`,"첫 실행 2\n둘째 실행 2":`Did you think that when open() inside the program can't find a file, it ends with 2, the same as python3 failing to open the file to run?`,"첫 실행 1\n둘째 실행 1":`Did you think a failed Python run always has exit code 1, whatever the reason?`}},"sh-python-11@v1":{title:`Stock list printing tool`,prompt:`You want to print the stock list in data/stock.txt with tools/show.py from the AI-made shop project. Choose every way of running it that, placed in the blank, prints milk and then bread.`,hints:[`For each option, first write down the current location at the moment python3 runs, then follow whether a file exists where data/stock.txt points from there.`,`Recall which folder a relative path inside Python code is resolved from.`],explanation:`The relative path data/stock.txt inside the Python code is looked up not from the folder holding the script but from the current location where python3 was run. So at the moment python3 runs, the current location must be shop, which contains the data folder. After cd shop, whether you run tools/show.py or the full path ~/shop/tools/show.py, the path only points to the file to run and the current location is shop, so milk and bread appear. Entering tools, where the script lives, running from home, or running inside data makes Python look for data/stock.txt again inside tools, home or data, so each stops with FileNotFoundError. This is why the README of an AI-made project tells you to run it from the project folder.`,code:`# ~/  ← current directory
# └── shop/
#     ├── data/
#     │   └── stock.txt
#     └── tools/
#         └── show.py
# shop/data/stock.txt contents:
#   milk
#   bread
# shop/tools/show.py contents:
#   for line in open("data/stock.txt"):
#       print(line.strip())
____`,option_explanations:[`The current location is shop, so data/stock.txt is found in shop/data and milk and bread are printed.`,`The current location is tools, so data/stock.txt is looked for inside tools and it stops with FileNotFoundError.`,`The current location is still home, so data/stock.txt is looked for in home and it stops with FileNotFoundError.`,`The full path only points to the file to run, and the current location is shop, so the shop/data list is printed.`,`The current location is data, so data/stock.txt is looked for inside data again and it stops with FileNotFoundError.`]},"sh-script-11@v1":{title:`Showing the assigned team`,prompt:`In a new terminal where no variable named TEAM exists yet, choose what the screen shows when these commands run in order.`,hints:[`First separate whether each of the three runs happens in the current shell or in a newly started shell.`,`Recall when a newly started program inherits the shell's variables, and where source runs a script.`],explanation:`bash team.sh starts a new shell (a child shell) to run the script, and a newly started program inherits only exported variables. TEAM=logistics exists only in the current shell, so in the first bash run TEAM is empty and [] appears. source team.sh runs the lines in the current shell, so it reads the current shell's TEAM and [logistics] appears. After export TEAM, TEAM becomes an environment variable, so the child shell started again with bash inherits the value and [logistics] appears. If a script needs to read a value created in the shell, export it first or run the script with source.`,code:`# ~/  ← current directory
# └── team.sh
# team.sh contents:
#   echo "[$TEAM]"
TEAM=logistics
bash team.sh
source team.sh
export TEAM
bash team.sh`,choices:[`[logistics]
[logistics]
[logistics]`,`[]
[]
[logistics]`,`[]
[logistics]
[]`,`[]
[logistics]
[logistics]`],answer:`[]
[logistics]
[logistics]`,choice_feedback:{"[물류]\n[물류]\n[물류]":`Did you think a script started with bash reads variables created in the current shell as they are?`,"[]\n[]\n[물류]":`Did you think a script can't read a variable that isn't exported, even when run with source?`,"[]\n[물류]\n[]":`Did you think export passes values only to programs like python3 and not to scripts started with bash?`}},"sh-files-12@v1":{title:`Putting a memo copy in a backup folder`,prompt:`You want to leave plan.txt where it is and put a copy of it inside a new folder, bak. bak does not exist yet. Choose every command that, placed in the blank, does this.`,hints:[`For each option, check whether bak exists as a folder at the moment cp or mv runs, and whether that command keeps the original.`,`Recall what cp creates when the target is an existing folder, a name that doesn't exist, and a nonexistent name ending in /.`],explanation:`cp puts a copy inside the target only when it is an existing folder; if the name doesn't exist, it creates a new file with that name. So only after mkdir bak creates the folder does cp plan.txt bak or cp plan.txt bak/ put a copy inside bak while the original plan.txt stays. Without the folder, cp plan.txt bak just creates a file named bak, and cp plan.txt bak/ with a trailing / fails because that folder doesn't exist. mv moves the original rather than copying it, so even though it lands in bak, plan.txt disappears from outside. Create the folder for the copy first.`,code:`# ~/memo/  ← current directory
# └── plan.txt
# plan.txt contents:
#   lunch meeting
____
ls
ls bak`,option_explanations:[`bak doesn't exist, so a file named bak is created, and ls bak shows that file name rather than folder contents.`,`The copy goes into the bak folder created first and the original stays, so both listings come out as intended.`,`The trailing / is there, but there is no bak folder, so cp errors and neither the copy nor bak is created.`,`mv moves the original into bak, so only bak remains in the outer listing.`,`bak is already an existing folder, so even without a trailing / the copy goes inside it, as intended.`]},"sh-path-12@v1":{title:`Going to the notes folder`,prompt:`The home folder (~) is /home/mina. Choose what the screen shows when these commands run in order.`,hints:[`After each command, write down which folder in the tree is the current location, and note that there are two folders named notes.`,`Recall which folder the shell moves to when cd is given no path at all.`],explanation:`cd with no path returns straight to the home folder from wherever you are. So the cd on the first line moves from reports to /home/mina, and since the move succeeded, it prints nothing. cd notes on the second line is a relative path, so it looks for notes in the new location, home, and enters /home/mina/notes. So ls shows todo.txt and pwd shows /home/mina/notes. Reading a bare cd as moving up one level leads into notes inside shop and sale.txt, and reading it as not moving at all leads to looking for notes in reports and a No such file or directory error. cd doesn't print where it moved, so use pwd to see the location. If you leave out the path after cd when copying an AI's instructions, every command after it runs in home, so check the location with pwd after moving.`,code:`# ~/
# ├── notes/
# │   └── todo.txt
# └── shop/
#     ├── notes/
#     │   └── sale.txt
#     └── reports/  ← current directory
cd
cd notes
ls
pwd`,choice_feedback:{"sale.txt\n/home/mina/shop/notes":`Did you think a cd with no path moves up one folder?`,"bash: cd: notes: No such file or directory\n/home/mina/shop/reports":`Did you think a cd with no path doesn't move anywhere?`,"/home/mina/shop/reports\nbash: cd: notes: No such file or directory\n/home/mina/shop/reports":`Did you think a cd with no path shows the current location, like pwd?`}},"sh-files-13@v1":{title:`Moving the bakery order sheets`,prompt:`Choose what the final ls shows after these commands run in order.`,hints:[`For each line, first check whether the today folder exists at that moment, then follow what mv can do then.`,`Recall what the last part of an mv target path means and what the part before it means.`],explanation:`mv source folder/newname moves the file into that folder and renames it, but the folder in the front part of the path must already exist. When the first line runs, today doesn't exist yet, so mv prints an error (the wording differs a little between macOS and Linux) and bread.txt stays where it is. mv doesn't create missing folders, and it doesn't skip the front part of the path and just rename. One failed line doesn't stop the next, so mkdir today creates the folder, and the third line moves cake.txt into today, renaming it pm.txt. So the final ls shows only bread.txt and today. When an AI gives you an mv that moves and renames into an archive folder, check that the folder exists first and run mkdir if it doesn't.`,code:`# ~/bakery/  ← current directory
# ├── bread.txt
# └── cake.txt
mv bread.txt today/am.txt
mkdir today
mv cake.txt today/pm.txt
ls`,choice_feedback:{today:`Did you think mv creates a missing folder named in the path while moving?`,"am.txt  today":`Did you think that when the folder in the path is missing, mv skips it and just renames the file in the current location?`,"bread.txt  cake.txt  today":`Did you think a file can't be moved using a path with a new name after the folder?`}},"sh-errors-13@v1":{title:`Night closing script errors`,prompt:`The files shown are all there is. Choose what the screen shows when this command runs.`,hints:[`For each error line, first decide whose name comes at the start: is it an error from the shell or from grep?`,`Recall what the shell does and doesn't create when saving with >, and how an error from the shell begins inside a script.`],explanation:`bash night.sh runs the lines of night.sh from the top. The > logs/day.txt on the first line is the shell opening the file to save to, and the shell creates files but not the missing logs folder, so it errors. Because the error comes from the shell inside a script, it starts with the script name and line number, as in night.sh: line 1:, instead of bash:. grep on the second line fails when it tries to read logs/day.txt, but that error comes from grep, not the shell, so it starts with grep: even inside the script. One failed line doesn't stop the next, so settlement done appears at the end. The start of an error line tells you on which line of the script the shell got stuck and which program failed. If running a script from an AI shows an error that starts with the script name and a line number, the script did run and the shell got stuck on that line, so check that line first.`,code:`# ~/  ← current directory
# └── night.sh
# night.sh contents:
#   echo "close 3 items" > logs/day.txt
#   grep close logs/day.txt
#   echo "settlement done"
bash night.sh`,choices:[`night.sh: line 1: logs/day.txt: No such file or directory
grep: logs/day.txt: No such file or directory
settlement done`,`bash: logs/day.txt: No such file or directory
grep: logs/day.txt: No such file or directory
settlement done`,`night.sh: line 1: logs/day.txt: No such file or directory
night.sh: line 2: grep: logs/day.txt: No such file or directory
settlement done`,`close 3 items
settlement done`],answer:`night.sh: line 1: logs/day.txt: No such file or directory
grep: logs/day.txt: No such file or directory
settlement done`,choice_feedback:{"bash: logs/day.txt: No such file or directory\ngrep: logs/day.txt: No such file or directory\n정산 끝":`Did you think an error the shell raises inside a script also starts with bash:, like a command typed in the terminal?`,"night.sh: line 1: logs/day.txt: No such file or directory\nnight.sh: line 2: grep: logs/day.txt: No such file or directory\n정산 끝":`Did you think every error inside a script, even one from grep, starts with the script name and line number?`,"마감 3건\n정산 끝":`Did you think the shell creates the missing logs folder when saving with >?`}},"sh-chain-12@v1":{title:`Checking the orders folder`,prompt:`Choose what the screen shows when these two lines run in order. The shell is bash.`,hints:[`For each line, first decide whether cd succeeded, then follow the commands from left to right, marking each as run or skipped.`,`Recall in what order && and || group, and whose exit code each one checks to decide whether to run the next command.`],explanation:`&& and || are read from left to right, and each always checks the exit code of the last command that actually ran before it. On the first line there is no order folder, so cd fails with an error, and || sees that failure and runs echo "folder missing". The && that follows sees the echo that just succeeded, so ls also runs, and since the failed cd left the location at shop, memo.txt and orders appear. On the second line, cd orders succeeds, so || skips the echo, and && sees the success of cd, the last command that ran, and runs ls, showing a.csv inside orders. Reading && as checking only the cd at the start of the line leads to dropping the first line's ls, and reading a successful cd as skipping everything after it leads to dropping the second line's ls. If you chain a command with && after an || echo meant to report a missing folder, that command runs in the original location even when the move fails, so group commands that must stop on a failed move as cd folder && command. In zsh, the macOS default shell, only the wording of the cd error differs.`,code:`# ~/shop/  ← current directory
# ├── memo.txt
# └── orders/
#     └── a.csv
cd order || echo "folder missing" && ls
cd orders || echo "folder missing" && ls`,choices:[`bash: cd: order: No such file or directory
folder missing
a.csv`,`bash: cd: order: No such file or directory
folder missing
memo.txt  orders`,`bash: cd: order: No such file or directory
folder missing
memo.txt  orders
a.csv`,`bash: cd: order: No such file or directory
folder missing`],answer:`bash: cd: order: No such file or directory
folder missing
memo.txt  orders
a.csv`,choice_feedback:{"bash: cd: order: No such file or directory\n폴더 없음\na.csv":`Did you think && decides whether to run ls based on whether the cd at the start of the line succeeded?`,"bash: cd: order: No such file or directory\n폴더 없음\nmemo.txt  orders":`Did you think a successful cd skips both the echo after || and the ls?`,"bash: cd: order: No such file or directory\n폴더 없음":`Did you think the part after && runs only if every command before && succeeded?`}},"sh-env-13@v1":{title:`Running the store tag tool`,prompt:`In a new terminal where SHOP and DESK do not exist yet, choose what the screen shows when these commands run in order. In the tree, * after a name marks it as executable, and a command named tag exists only in ~/bin.`,hints:[`For each variable, note separately whether it carries the export mark and whether its value changed afterwards, then follow what values tag inside job.sh receives.`,`Recall whether the export mark stays after a new value is assigned, and what a program run afterwards receives when you change a variable that is already an environment variable.`],explanation:`export marks a variable to be passed on to newly run programs as well, and that mark stays even when only the value is reassigned, as in SHOP=branch. So SHOP is passed on with its changed value, branch. DESK was never exported, so it exists only in the current shell, and the shell started by bash job.sh and the tag run inside it don't receive it, so it is empty. PATH is an environment variable that has been exported since the terminal opened, so even when changed without export as PATH="$HOME/bin:$PATH", the job.sh run afterwards inherits the changed PATH and finds tag in ~/bin. So the screen shows [branch] []. Thinking the value at export time is passed on leads to [main], and thinking PATH must also be exported to be passed on leads to command not found. Even when an AI tells you to change PATH without export, the scripts and programs you run afterwards all use the changed PATH.`,code:`# ~/  ← current directory
# ├── bin/
# │   └── tag*
# └── job.sh
# bin/tag contents:
#   #!/bin/bash
#   echo "[$SHOP] [$DESK]"
# job.sh contents:
#   tag
export SHOP=main
SHOP=branch
DESK=3
PATH="$HOME/bin:$PATH"
bash job.sh`,choices:[`[main] []`,`job.sh: line 1: tag: command not found`,`[branch] [3]`,`[branch] []`],answer:`[branch] []`,choice_feedback:{"[본점] []":`Did you think a value reassigned without export after exporting isn't passed on, and the value at export time is passed instead?`,"job.sh: line 1: tag: command not found":`Did you think a PATH changed without export is used only in the current shell, so job.sh run with bash doesn't know about ~/bin?`,"[분점] [3번]":`Did you think variables created in the shell are passed to programs you run even without export?`}},"sh-script-12@v1":{title:`Sending files to a branch`,prompt:`Put each option in the blank of send.sh and run the command below. Choose every option that prints the two lines To: HQ and Files (2): a.csv b.csv, in that order.`,hints:[`For each option, write down what to, $# and $@ hold right after the command in the blank finishes.`,`Recall what shift changes and what it doesn't, and what $0 holds.`],explanation:`Running bash send.sh HQ a.csv b.csv makes $1 HQ, $2 a.csv and $3 b.csv inside the script, and $# is 3. To keep HQ as the recipient and leave only the other two as files, store the first argument in to first and then drop it with shift. shift drops the first argument and moves the rest down one place, changing $# to 2 and $@ to a.csv b.csv, but the HQ already stored in to stays. Swapping the order and running shift first means $1 is already a.csv, so to becomes a.csv, and leaving out shift counts three files. $0 is not an argument but the script path used to run it, send.sh, so storing it in to makes the recipient send.sh, and shifting twice drops a.csv too. When an AI-made script stores the first argument in a variable on its first line and shifts right away, it intends to handle the remaining arguments together as "$@".`,code:`# ~/  ← current directory
# └── send.sh
# send.sh contents:
#   ____
#   echo "To: $to"
#   echo "Files ($#): $@"
bash send.sh HQ a.csv b.csv`,option_explanations:[`shift drops HQ first, so to holds a.csv and the To: line shows a.csv.`,`to holds HQ, but without shift there are still three arguments, so Files (3): HQ a.csv b.csv appears.`,`$0 is the script path used to run it, so to holds send.sh and To: send.sh appears.`,`After to stores HQ, shift drops HQ, leaving two arguments, a.csv b.csv, so the two target lines appear.`,`Shifting twice drops a.csv as well, so Files (1): b.csv appears.`]},"sh-python-12@v1":{title:`Counting items from boxes`,prompt:`Choose every command that, placed in the blank, prints only the single line Total 18 items.`,hints:[`For each option, first write down exactly what text goes into sys.argv[1].`,`Recall what type command-line arguments have in sys.argv, and what text int() can turn into an integer.`],explanation:`Arguments passed on the command line always arrive in sys.argv as text, even when they look like numbers. pack.py converts the first argument to an integer with int(sys.argv[1]) and multiplies by 6, so the first argument must be integer-shaped text for Total 18 items to appear. 3 arrives as the text 3, which int() turns into the integer 3, and for "3" the shell removes the quotes, so the same text 3 is passed. Adding another argument, as in 3 6, still leaves sys.argv[1] as the first argument 3, so the result is the same. 3.0 is text with a decimal point, which int() can't convert, and 2+1 is text that neither the shell nor Python evaluates, so both stop with ValueError. If a value passed at run time is used in a calculation, first check that it is integer-shaped text.`,code:`# ~/  ← current directory
# └── pack.py
# pack.py contents:
#   import sys
#   boxes = int(sys.argv[1])
#   print("Total", boxes * 6, "items")
____`,option_explanations:[`sys.argv[1] is the text 3.0, which int() can't convert to an integer, so it stops with ValueError.`,`The shell removes the quotes and passes just the text 3, so int() makes it 3 and Total 18 items appears.`,`The argument is the unevaluated text 2+1, which int() can't convert, so it stops with ValueError.`,`int() turns the text 3 into the integer 3 and multiplies by 6, so Total 18 items appears.`,`sys.argv[1] is the first argument 3, and 6 stays unused in sys.argv[2], so Total 18 items appears.`]},"sh-text-13@v1":{title:`Return records from two stores`,prompt:`You want to see the return lines from the two stores' logs together with which file each line came from. Choose every command that, placed in the blank, prints the two lines east.log:1 return and west.log:2 returns, in that order.`,hints:[`For each option, first work out how grep receives the lines of the two logs: as file names or through a pipe.`,`Recall when grep adds the file name before each line and when it leaves it out.`],explanation:`When grep is given two or more files, it prefixes every matching line with the name of the file it came from and a colon. So grep return east.log west.log shows east.log:1 return and west.log:2 returns. grep return *.log gives the same result, because the shell expands *.log into the two names east.log and west.log, and check returns in memo.txt is left out because it isn't a .log file. -h leaves out the names even with several files, and two greps separated by ; each receive only one file, so they add no names. Joining the files with cat and piping them makes grep receive only the joined text, so it can't tell which file a line came from. The east.log: in the output is a label grep adds, not text in the file, so read the line content from after the colon. When you search several logs for the same word, the file names tell you right away which log to open.`,code:`# ~/shop/  ← current directory
# ├── east.log
# ├── memo.txt
# └── west.log
# east.log contents:
#   12 orders
#   1 return
# memo.txt contents:
#   check returns
# west.log contents:
#   2 returns
____`,choices:[`grep -h return east.log west.log`,`cat east.log west.log | grep return`,`grep return east.log west.log`,`grep return east.log; grep return west.log`,`grep return *.log`],option_explanations:[`-h leaves out the file names, so only 1 return and 2 returns appear.`,`grep receives only the joined text from the pipe, so it shows 1 return and 2 returns without file names.`,`grep receives two files and adds east.log: and west.log: to the matching lines, giving the two target lines.`,`Each grep receives only one file, so 1 return and 2 returns appear without names.`,`The shell expands *.log to east.log and west.log, so grep receives two files and the two target lines appear.`]},"sh-find-13@v1":{title:`Cleaning temp files in the app folder`,prompt:`You want to delete every .tmp file directly under the app folder while leaving the files in the keep folder alone. Choose every command that, placed in the blank, makes the final find show only the two lines ./keep/b.tmp and ./main.py.`,hints:[`For each option, check one by one whether .cache.tmp, a.tmp and keep/b.tmp are deleted.`,`Recall how the shell's * and find's -name pattern treat names that start with ., and what the number after -maxdepth sets.`],explanation:`The shell's * skips hidden names that start with ., but find's -name "*.tmp" also matches the hidden file .cache.tmp. find searches subfolders all the way down, so -maxdepth 1 is needed to limit it to what is directly under the starting point, which keeps keep/b.tmp. So find . -maxdepth 1 -name "*.tmp" -delete deletes .cache.tmp and a.tmp, and adding -type f targets the same files. With rm *.tmp, the shell expands *.tmp only to a.tmp, so .cache.tmp remains, and find without -maxdepth deletes keep/b.tmp too. -maxdepth 0 looks only at the starting point . itself, so nothing is deleted. Always write -maxdepth right after the starting point (GNU find on Linux warns if it comes after a test). Before deleting with find, run the same find without -delete first to check whether hidden files are included.`,code:`# ~/app/  ← current directory
# ├── .cache.tmp
# ├── a.tmp
# ├── keep/
# │   └── b.tmp
# └── main.py
____
find . -type f | sort`,option_explanations:[`Of the files directly under, only .cache.tmp and a.tmp match *.tmp and are deleted, leaving keep/b.tmp and main.py.`,`The shell's * skips hidden names and deletes only a.tmp, so .cache.tmp remains and three lines appear.`,`find searches into keep and deletes b.tmp too, so only the line ./main.py remains.`,`find looks only directly under and matches hidden names too, deleting .cache.tmp and a.tmp: the two target lines remain.`,`find looks only at the starting point . itself, which doesn't match *.tmp, so nothing is deleted and four lines remain.`]},"sh-subst-13@v1":{title:`Visiting the order log folder`,prompt:`The home folder (~) is /home/mina. You meant to move to shop/logs, view today.log, return one level up to shop, and confirm with the final pwd. Instead, the screen showed Moved: /home/mina/shop/logs, then cat: today.log: No such file or directory and /home/mina. To make the screen show the three lines Moved: /home/mina/shop/logs, 3 orders and /home/mina/shop, choose the line that is wrong as written and causes this.`,hints:[`Write down the current location after each line, and compare the path line 9 shows with the location the final pwd shows.`,`Recall whether a cd and variables run in a subshell (a separate shell) remain in the current shell outside it.`],explanation:`Commands inside $( ) run in a subshell, a copy of the current shell, and only their output comes back out. The cd logs on line 8 moves only inside the subshell, so here gets /home/mina/shop/logs from pwd, but the outer shell's location stays at shop. So line 9 shows the logs path and makes it look as if you moved, but cat on line 10 looks for today.log in shop and fails, and cd .. on line 11 goes up one level from shop to home. Fixing line 8 to move in the outer shell and then store the path, as in cd logs && here=$(pwd), makes cat show 3 orders, cd .. return to shop, and the final pwd print /home/mina/shop. Adding logs/ on line 10 shows the content, but the final location is still home, and prepending cd logs && to line 10 just makes another line do the move line 8 failed to do, so lines 10 and 11 are correct as written. $(cd folder && pwd), which only finds a path, differs from cd folder, which actually moves, so when you need to move, run cd outside $( ).`,code:`# ~/  ← current directory
# └── shop/
#     └── logs/
#         └── today.log
# shop/logs/today.log contents:
#   3 orders
cd shop
here=$(cd logs; pwd)
echo "Moved: $here"
cat today.log
cd ..
pwd`,choice_feedback:{10:`Did you think cat today.log failed because the cat line is missing the logs/ path?`,11:`Did you think the final location came out as home because cd .. went up two levels?`}},"sh-words-12@v1":{title:`Pattern stored before the manifests changed`,prompt:`Choose, in order, the output of the final display commands. Run them fresh from the starting state shown.`,hints:[`Write down the text stored in the variable and the actual file list at two separate moments.`,`Check the quoting used when the variable is expanded together with the files that match the pattern at that moment.`],explanation:`names stores the pattern text inside single quotes. It is not a list of file names. When the loop expands $names without quotes, the pattern matches the current files, so the renamed A is left out and the newly copied C is included. After sort they appear in the order B, C.`,code:`# ~/loadboard/  ← current directory
# ├── loadA.csv
# └── loadB.csv
# loadA.csv contents:
#   bay=A units=2
# loadB.csv contents:
#   bay=B units=4
names='load*.csv'
mv loadA.csv done.log
cp loadB.csv loadC.csv
for f in $names; do echo "$f"; done | sort`,choice_feedback:{"loadA.csv\nloadB.csv":`Did you think storing a pattern in a variable also fixes the list of file names in advance?`,"load*.csv":`Did you think the asterisk inside a variable expanded without quotes still stays as literal text?`,"loadB.csv":`Did you think a file copied after storing the pattern is left out even when the pattern is expanded later?`}},"sh-redirect-12@v1":{title:`Screen copy and running audit log`,prompt:`Choose, in order, the output of the final display commands. Run them fresh from the starting state shown.`,hints:[`Draw the generating program's two outputs and the two destinations tee writes to.`,`Check separately whether the earlier record is kept and which path the redirection after tee changes.`],explanation:`Only the four normal output lines of emit.py go to tee, and the single error line goes to warn.log. tee -a keeps the earlier line in audit.log and adds the four lines, and also sends the same four lines on as normal output. > shown.log saves only tee's normal output, so tee still writes to audit.log. The three counts are 5, 4 and 1.`,code:`# ~/joblog/  ← current directory
# ├── emit.py
# └── audit.log
# audit.log contents:
#   job=old
# emit.py contents:
#   import sys
#   print("job=A")
#   print("job=B")
#   print("warn=C", file=sys.stderr)
#   print("job=D")
#   print("job=E")
python3 emit.py 2>warn.log | tee -a audit.log > shown.log
grep -c '^job=' audit.log
grep -c '^job=' shown.log
grep -c '^warn=' warn.log`,choice_feedback:{"4\n4\n1":`Did you think tee -a also erases the existing record and saves only the new output?`,"1\n4\n1":`Did you think redirecting tee's normal output to a file also stops tee writing to its named file?`,"5\n4\n0":`Did you think 2> discards errors instead of saving them to a file?`}},"sh-env-14@v1":{title:`Script that meets an unset owner code`,prompt:`DESK_OWNER is not set anywhere in the shell or the environment. Choose what the screen shows after these three commands run. The error message from bash guard.sh itself goes only to a file.`,hints:[`Distinguish variables created inside the script from a variable that was never created.`,`Check, in order, when the variable expansion error happens, the exit status of the child run, and the file the parent reads.`],explanation:`tag is created with an empty value, and the default-value expansion safely prints idle. On the line that expands DESK_OWNER, which was never created, set -u stops the script, so released never appears. The exit status of the bash run is 1. The error goes to err.log, and the parent shell then shows that status followed by out.log.`,code:`# ~/dispatchguard/  ← current directory
# └── guard.sh
# guard.sh contents:
#   set -u
#   tag=""
#   echo "\${tag:-idle}"
#   echo "$DESK_OWNER"
#   echo "released"
bash guard.sh > out.log 2>err.log
echo "$?"
cat out.log`,choice_feedback:{"0\nidle\n\nreleased":`Did you think that even under set -u a missing variable becomes empty text and the rest of the script keeps running?`,1:`Did you think set -u stops the script first even when tag, which holds an empty value, is expanded with a default?`,"0\nidle":`Did you think a script that stops on a missing variable still ends with a success status?`}},"sh-chain-13@v1":{title:`Pipeline where two checkers fail`,prompt:`Choose, in order, the output of the final display commands. Run them fresh from the starting state shown.`,hints:[`Write down the number each stage ends with, in pipeline order.`,`Check whether the current pipeline status setting picks the last stage's status or one of the failed stages' statuses.`],explanation:`The three stages end with statuses 2, 3 and 0 in order. With pipefail on, a failure inside the pipeline is reflected in the overall status, and when several stages fail, the status of the rightmost failure is used. So it is 3, from check.py. The final sort succeeding does not turn the whole pipeline into a success, and a failure does not turn every number into 1.`,code:`# ~/parcelpipe/  ← current directory
# ├── make.py
# └── check.py
# make.py contents:
#   import sys
#   print("parcel=A units=2")
#   print("parcel=B units=5")
#   print("parcel=C units=1")
#   print("parcel=D units=4")
#   print("parcel=E units=3")
#   sys.exit(2)
# check.py contents:
#   import sys
#   for row in sys.stdin:
#       print(row.strip())
#   sys.exit(3)
set -o pipefail
python3 make.py | python3 check.py | sort > captured.log
echo "$?"`,choice_feedback:{2:`Did you think pipefail uses the status of the leftmost of several failures?`,0:`Did you think that even with pipefail on, the last stage's success is the whole pipeline's status?`,1:`Did you think pipefail turns any failure status into the number 1?`}},"sh-script-13@v1":{title:`Leaving close files via the intake folder`,prompt:`Using all four pieces once each, save the five rows of daily.csv unchanged in orders/saved.csv, and save staged in phase in the original orderdesk folder. The commands run right after the code above. Choose the order that creates the two files you want.`,hints:[`First mark which folder each of the two result files must be in.`,`Trace the current location and variable that source changes, and check where each file written with a relative path ends up.`],explanation:`Running source moves the current shell's location to orders and also sets AREA to staged. From there, daily.csv is saved as saved.csv, then cd .. returns to orderdesk. Finally, writing the current AREA to phase leaves staged in the original folder. Unlike running it separately with bash tools/enter.sh, the current shell's location and variables change along with it.`,code:`# ~/orderdesk/  ← current directory
# ├── orders/
# │   └── daily.csv
# └── tools/
#     └── enter.sh
# orders/daily.csv contents:
#   job=A units=2
#   job=B units=4
#   job=C units=1
#   job=D units=5
#   job=E units=3
# tools/enter.sh contents:
#   cd orders
#   AREA=staged
AREA=waiting`},"sh-chain-14@v1":{title:`Keeping a failure status and sorted receipts`,prompt:`Using all four pieces once each, save make.py's exit status, 2, in state, and save the five job rows in sorted, ordered from job=A to job=E. The commands run right after the code above. Choose an order that satisfies both conditions.`,hints:[`Track file contents and exit statuses separately, and note the value each piece needs before it reads.`,`Check when the most recent command's status must go into a variable to be preserved. Also look for tasks that are independent after it is saved.`],explanation:`make.py writes five rows to part and then ends with status 2. status=$? must come right after it to save that number. Running sort first would change $? to sort's success status, 0. Writing the saved status to state and sorting the already-written part are independent of each other, so after the status is saved, the last two pieces can go in either order.`,code:`# ~/receiptrun/  ← current directory
# └── make.py
# make.py contents:
#   import sys
#   print("job=E units=3")
#   print("job=A units=2")
#   print("job=D units=5")
#   print("job=B units=4")
#   print("job=C units=1")
#   sys.exit(2)
status=0`},"sh-env-15@v1":{title:`Fee report with a stored default rate`,prompt:`FEE_BASE is not set anywhere in the shell or the environment. You want the screen to show two lines of 0 followed by the five rows of jobs.csv, running all the way to the end. Choose every line that fits the blank. Each option runs from the same starting state.`,hints:[`Think about what state the variable must be in for the first two lines of the finished report.`,`Separate using a default value from actually storing a value in the variable, and check the later direct expansion too.`],explanation:`An assignment that takes the default on the right and stores it in the variable, an export containing that same assignment, and an assignment that stores 0 directly all set FEE_BASE to 0. Merely showing the default with echo creates no variable, so the script stops at the later direct expansion. Storing an empty string makes only the first echo show the default 0, while the second echo prints a blank line, which misses the goal.`,code:`# ~/feereport/  ← current directory
# └── jobs.csv
# jobs.csv contents:
#   job=A units=2
#   job=B units=4
#   job=C units=1
#   job=D units=5
#   job=E units=3
set -u
____
echo "\${FEE_BASE:-0}"
echo "$FEE_BASE"
cat jobs.csv`,option_explanations:[`Stores the default 0 in the variable itself, so both outputs match and the five rows follow.`,'Prints 0 twice (from its own echo and the next ${FEE_BASE:-0}) without setting FEE_BASE, so the script stops at "$FEE_BASE".',`Stores 0 in the current shell and also marks it for export, completing both outputs and the five rows.`,`The first output is the default 0, but the second is a blank line, which misses the goal.`,`Stores the text 0 directly, completing both outputs and the five rows.`]},"sh-python-13@v1":{title:`Two reference points: package and data file`,prompt:`tasks/__init__.py is an empty file. Choose every way of running the code that prints dispatch and then the five rows of orders.csv, running all the way to the end. Each option runs fresh from the same starting state shown.`,hints:[`Write down separately what Python uses to find the program and what it uses to open orders.csv.`,`Check whether the module search location set by the way it runs and the shell's current location satisfy both conditions together.`],explanation:`When tasks.run is run with -m, the current folder shipreport is where the module search starts, so tasks is found. orders.csv is also opened relative to shipreport, where it runs, so the five rows are read. Running tasks/run.py directly as a file makes the tasks folder the first search location, so tasks can't be found again inside it. Moving only the data into tasks lets the import succeed but makes opening the file fail. After -m, write a module name joined with dots, not a file path.`,code:`# ~/shipreport/  ← current directory
# ├── orders.csv
# └── tasks/
#     ├── __init__.py
#     ├── helper.py
#     └── run.py
# orders.csv contents:
#   job=A units=2
#   job=B units=4
#   job=C units=1
#   job=D units=5
#   job=E units=3
# tasks/__init__.py contents:
# tasks/helper.py contents:
#   LABEL = "dispatch"
# tasks/run.py contents:
#   from tasks import helper
#   print(helper.LABEL)
#   with open("orders.csv") as data:
#       for row in data:
#           print(row.strip())
____`,option_explanations:[`Running the file directly searches from the tasks folder, so the tasks package is not found.`,`From the project root, both the package search and the relative path to orders.csv work.`,`The package search succeeds, but orders.csv is not in the current location, so opening the file fails.`,`It names the original project root before running, so both the package and data reference points work.`,`A file path after -m can't be found as a module name.`]},"sh-path-13@v1":{title:`After peeking at the night shift folder`,prompt:`Choose the full output when the commands run in order from the starting state shown.`,hints:[`Distinguish whether each command changes the location or only looks at a place.`,`Look for the relative path given to cat in the location where it actually runs.`],explanation:`Giving ls a path only shows the names there; it does not change the current location. So the next cat reads the manifest.csv directly under depotview. To read the file in night, give cat that path too or move there first. The listing's output is sent to /dev/null, so it doesn't stay on screen.`,code:`# ~/depotview/  ← current directory
# ├── manifest.csv
# └── night/
#     └── manifest.csv
# manifest.csv contents:
#   crate=amber qty=4
#   crate=blue qty=7
#   crate=coral qty=2
#   crate=ivory qty=6
#   crate=jade qty=3
# night/manifest.csv contents:
#   night=amber qty=4
#   night=blue qty=7
#   night=coral qty=2
#   night=ivory qty=6
#   night=jade qty=3
ls night > /dev/null
cat manifest.csv`,choices:[`crate=amber qty=4
crate=blue qty=7
crate=coral qty=2
crate=ivory qty=6
crate=jade qty=3`,`night=amber qty=4
night=blue qty=7
night=coral qty=2
night=ivory qty=6
night=jade qty=3`,`manifest.csv`,`(no output)`],answer:`crate=amber qty=4
crate=blue qty=7
crate=coral qty=2
crate=ivory qty=6
crate=jade qty=3`,choice_feedback:{"night=amber qty=4\nnight=blue qty=7\nnight=coral qty=2\nnight=ivory qty=6\nnight=jade qty=3":`Did you think ls night also moves the location like cd night, so the later cat reads the night data?`,"manifest.csv":`Did you think cat prints only the file name instead of its contents?`,"(출력 없음)":`Did you think the /dev/null output setting on the first command also applies to the next cat, so nothing appears?`}},"sh-path-14@v1":{title:`Night data lookup, then day records`,prompt:`In the blank you want to read the night data once, and the following cat should read the day data. The final location must be the starting location, and audit.txt must remain as it is. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`Track not only the blank's output but also the location after the blank finishes.`,`Compare that with the location the later relative file read and pwd need.`],explanation:`cat with a path reads the night data without moving. Briefly entering night, reading, and returning to the previous location gives the same result. Ending while still moved makes the later cat read the night data too, and pwd also points to night. ls shows only names instead of contents.`,code:`# ~/returnshift/  ← current directory
# ├── manifest.csv
# └── night/
#     └── manifest.csv
# manifest.csv contents:
#   crate=amber qty=4
#   crate=blue qty=7
#   crate=coral qty=2
#   crate=ivory qty=6
#   crate=jade qty=3
# night/manifest.csv contents:
#   night=amber qty=4
#   night=blue qty=7
#   night=coral qty=2
#   night=ivory qty=6
#   night=jade qty=3
echo "view=started" > audit.txt
____
cat manifest.csv
pwd
cat audit.txt`,option_explanations:[`The later read and the location both stay in night, so the night data is read twice.`,`Trying to read the folder itself causes an error, and the night data is not read.`,`Only the night file's name appears; its contents are not read.`,`It reads only the night data by path, preserving the later day data and the location.`,`It returns after reading the night data, so the later read and the location stay as intended.`]},"sh-words-13@v1":{title:`Lookup list stored across lines`,prompt:`Choose the full output when the commands run in order from the starting state shown.`,hints:[`First compare whether quotes are used on the two lines that expand the variable.`,`Distinguish a newline inside one argument from a newline that separates arguments, then see whether the pattern expands.`],explanation:`A variable wrapped in double quotes is passed as one argument, newline included, so two lines appear inside the first pair of angle brackets. An unquoted variable is split at the newline, and the pattern in the first word expands to the current file names. The second printf receives the two CSV names and note.txt as separate arguments.`,code:`# ~/maskreceipt/  ← current directory
# ├── rackP.csv
# ├── rackR.csv
# └── note.txt
# rackP.csv contents:
#   pallet=P
# rackR.csv contents:
#   pallet=R
# note.txt contents:
#   checked
targets="rack*.csv
note.txt"
printf '<%s>\\n' "$targets"
printf '<%s>\\n' $targets`,choice_feedback:{"<rack*.csv\nnote.txt>\n<rack*.csv>\n<note.txt>":`Did you think a pattern inside a variable is not expanded again even when the variable is unquoted?`,"<rackP.csv>\n<rackR.csv>\n<note.txt>\n<rackP.csv>\n<rackR.csv>\n<note.txt>":`Did you think a variable inside double quotes is also split at newlines and its pattern expanded?`,"<rack*.csv>\n<note.txt>\n<rackP.csv>\n<rackR.csv>\n<note.txt>":`Did you think double quotes block only the pattern and still split arguments at newlines?`}},"sh-words-14@v1":{title:`Search setting for the next shift`,prompt:`You want to replace selection.cfg with a single line containing the text crate*.csv, not the current file names, and hand it to the next shift. The two records in audit.txt must also remain. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`Distinguish the current file list from the setting text to be used next time.`,`Check separately the step that expands the variable's value and the step that overwrites the file with it.`],explanation:`The setting must keep the pattern text itself, not the file names that currently match. A variable wrapped in double quotes, or the pattern itself wrapped in single quotes, writes that text as one value. Wrapping the variable name in single quotes leaves the variable name itself, and appending keeps the old setting as well.`,code:`# ~/maskhandoff/  ← current directory
# ├── crateA.csv
# ├── crateB.csv
# └── selection.cfg
# crateA.csv contents:
#   crate=amber qty=4
#   crate=blue qty=7
#   crate=coral qty=2
#   crate=ivory qty=6
#   crate=jade qty=3
# crateB.csv contents:
#   backup=amber qty=4
#   backup=blue qty=7
#   backup=coral qty=2
#   backup=ivory qty=6
#   backup=jade qty=3
# selection.cfg contents:
#   OLD-PATTERN
mask="crate*.csv"
echo "queue=batch" > audit.txt
____
echo "saved=yes" >> audit.txt
cat selection.cfg
cat audit.txt`,option_explanations:[`The two currently matching file names are saved.`,`The pattern in the variable's value is not expanded and overwrites the old setting.`,`The text $mask is saved instead of the pattern.`,`It writes the pattern itself as one line, replacing the old setting.`,`The old OLD-PATTERN line remains, so the setting has two lines.`]},"sh-redirect-13@v1":{title:`Saving a name list of the check files`,prompt:`Choose the full output when the commands run in order from the starting state shown.`,hints:[`See which comes first: the setup before the command runs or the actual listing.`,`Write down which names are in the folder at the exact moment the listing is read.`],explanation:`The shell creates listing.txt before running ls. So when ls reads the current folder, listing.txt is already in the name list. ls writing to a file puts one name per line, saved in this environment's name order. The cat afterwards shows those four lines.`,code:`# ~/rosterindex/  ← current directory
# ├── intake.csv
# ├── route.csv
# └── seal.csv
# intake.csv contents:
#   crate=amber qty=4
#   crate=blue qty=7
#   crate=coral qty=2
#   crate=ivory qty=6
#   crate=jade qty=3
# route.csv contents:
#   route=river
# seal.csv contents:
#   seal=checked
ls > listing.txt
cat listing.txt`,choice_feedback:{"intake.csv\nroute.csv\nseal.csv":`Did you think ls reads the whole list before the output file is created, so that file isn't in the list?`,"listing.txt":`Did you think the output destination also changes what ls lists to just that one file?`,"intake.csv\nroute.csv\nseal.csv\nlisting.txt":`Did you think the output file is created after ls sorts the names, so it is added separately as the last line?`}},"sh-redirect-14@v1":{title:`Sharing check results with the missing-file notice`,prompt:`You want to write the normal data and the missing.csv notice identically and fresh to both shared.log and screen.log. The old OLD-AUDIT line must be gone, and nothing may appear separately on screen while the blank runs. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`Distinguish the command that produces the error from the command the stream setting is attached to.`,`Check what goes into each of the two result files and whether the existing shared copy is emptied.`],explanation:`To send the first cat's error on to the next command as well, the streams must be merged on that cat. A stream setting attached after tee applies only to tee and cannot catch the earlier cat's error. Collecting both streams in one file first and then copying it also makes the two result files identical. Using the append option leaves the old audit line in the shared copy, which misses the goal.`,code:`# ~/channelrelay/  ← current directory
# ├── manifest.csv
# └── shared.log
# manifest.csv contents:
#   crate=amber qty=4
#   crate=blue qty=7
#   crate=coral qty=2
#   crate=ivory qty=6
#   crate=jade qty=3
# shared.log contents:
#   OLD-AUDIT
echo "review=pending" > audit.txt
____
echo "shared copy"
cat shared.log
echo "screen copy"
cat screen.log`,option_explanations:[`The earlier cat's missing-file notice leaks to the screen and is missing from both result files.`,`The missing-file notice is discarded, so only the normal data remains in both files.`,`tee sends the two streams merged on cat to two fresh files.`,`The old line remains in the shared copy, so the two files differ.`,`Copying the file that collected both streams makes an identical, fresh shared copy.`]},"sh-files-14@v1":{title:`Running the same archive copy twice`,prompt:`Choose the full output when the commands run in order from the starting state shown.`,hints:[`Check whether the target folder exists right before each of the two copies runs.`,`Sketch separately where the file created first and the folder added the second time end up relative to each other.`],explanation:`The first time, archive doesn't exist, so a folder with that name is created and orders.csv goes directly into it. The second time, archive already exists, so the whole dispatch folder goes inside it. So the archive holds both the first file and the file inside the inner dispatch. The final find looks only under archive.`,code:`# ~/repeatcapture/  ← current directory
# └── dispatch/
#     └── orders.csv
# dispatch/orders.csv contents:
#   crate=amber qty=4
#   crate=blue qty=7
#   crate=coral qty=2
#   crate=ivory qty=6
#   crate=jade qty=3
cp -r dispatch archive
cp -r dispatch archive
find archive -type f | sort`,choice_feedback:{"archive/orders.csv":`Did you think repeating the same cp always just overwrites the first archive layout, leaving one file?`,"archive/dispatch/orders.csv":`Did you think cp -r always adds the source folder's name as an extra level, even when the target doesn't exist at first?`,"archive/dispatch/orders.csv\narchive/orders.csv\ndispatch/orders.csv":`Did you think find, given a folder, also finds and shows other source files in the current location?`}},"sh-text-14@v1":{title:`Per-file check counts for each gate`,prompt:`Choose the full output when the commands run in order from the starting state shown.`,hints:[`Check whether a single run of the command gives a value per file or one overall total.`,`Look at the label added when there are several files, together with the file that has no matching lines.`],explanation:`grep -c counts matching lines separately for each file. Because two or more files were given, each count is also prefixed with the file name. east has two lines containing OK and west has none, so 0 appears. A file with no matches is not dropped from the result; its count is shown.`,code:`# ~/gatecounts/  ← current directory
# ├── east.log
# └── west.log
# east.log contents:
#   OK seal
#   WAIT paper
#   OK load
#   WAIT driver
#   WAIT route
# west.log contents:
#   WAIT seal
#   WAIT paper
#   WAIT load
#   WAIT driver
#   WAIT route
grep -c OK east.log west.log > counts.txt
cat counts.txt`,choice_feedback:{2:`Did you think giving grep -c several files prints only one total of all matching lines?`,"east.log:2":`Did you think a file with no matching lines is also left out of the count output?`,"2\n0":`Did you think that when -c prints only counts, no names are added even with several files?`}},"sh-find-14@v1":{title:`Cleaning only top-level drafts`,prompt:`You want to delete only the .tmp files directly under dispatch, hidden files included. The folder with the same extension and its contents, the deeper old.tmp, and anchor.tmp outside must all remain. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`Look separately at how many levels below the starting point it checks and whether it requires a file or a folder.`,`Check whether the shell changes the pattern first or find receives the original pattern.`],explanation:`Limiting the depth to one level and selecting only files makes the two drafts directly under dispatch the only targets. find's name test also matches hidden files. The inner old.tmp and the contents of the folder with the same extension remain. An unquoted pattern is first expanded by the shell to anchor.tmp outside, so the intended pattern is lost.`,code:`# ~/depthcleanup/  ← current directory
# ├── anchor.tmp
# └── dispatch/
#     ├── fresh.tmp
#     ├── .quiet.tmp
#     ├── crate.tmp/
#     │   └── keep.csv
#     └── nested/
#         └── old.tmp
# anchor.tmp contents:
#   outside audit
# dispatch/fresh.tmp contents:
#   crate=amber qty=4
#   crate=blue qty=7
#   crate=coral qty=2
#   crate=ivory qty=6
#   crate=jade qty=3
# dispatch/.quiet.tmp contents:
#   hidden draft
# dispatch/crate.tmp/keep.csv contents:
#   approved
# dispatch/nested/old.tmp contents:
#   nested pending
echo "review=start" > audit.txt
____
echo "review=end" >> audit.txt
find dispatch -type f | sort
cat audit.txt`,option_explanations:[`It finds and deletes only the hidden and regular draft files directly under dispatch.`,`It also deletes the inner nested/old.tmp, breaking the keep condition.`,`Even with the tests in a different order, it limits both the depth and the type.`,`The pattern turns into the name anchor.tmp, so the two drafts remain.`,`It passes only the files found in the same range to rm, which deletes them.`]},"sh-subst-14@v1":{title:`Collecting data while keeping the next checkpoint`,prompt:`You want to put the approved live data in excerpt while keeping the outer zone, the next review point, at hold. The audit record must also remain. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`Separate which variable assignments run inside the parentheses and which run outside.`,`Check the output that comes back into the variable and the working setting that remains outside.`],explanation:`The inside of a command substitution runs separately, so changing zone there leaves the outer hold in place. Only the approved data printed by the cat inside comes back into excerpt. Reading the approved file path directly from the start also leaves the outer variable unchanged. Single quotes block command substitution and variable expansion.`,code:`# ~/scopehandoff/  ← current directory
# ├── live/
# │   └── manifest.csv
# └── hold/
#     └── manifest.csv
# live/manifest.csv contents:
#   crate=amber qty=4
#   crate=blue qty=7
#   crate=coral qty=2
#   crate=ivory qty=6
#   crate=jade qty=3
# hold/manifest.csv contents:
#   held=amber qty=4
#   held=blue qty=7
#   held=coral qty=2
#   held=ivory qty=6
#   held=jade qty=3
zone=hold
echo "review=next" > audit.txt
____
echo "$zone"
echo "$excerpt"
cat audit.txt`,option_explanations:[`The outer zone changes to live, so the next review point is lost.`,`It changes the zone only inside and brings back just the approved data's output.`,`The text of the command substitution is stored instead of the actual data.`,`The variable name stays in the path as written, so the file can't be read.`,`It reads the approved file directly and keeps the outer zone and the audit record.`]},"sh-script-14@v1":{title:`Separating the tool name from the handoff owner`,prompt:`Choose the full output when the commands run in order from the starting state shown.`,hints:[`Distinguish the value that points to the script from the values passed to it.`,`Write down the moment a value goes into first and the argument list after shift.`],explanation:`$0 is tools/scan.sh as written at run time and is not counted among the arguments. first gets a copy of the first value received, Dock West. After shift, two arguments, urgent and batch, remain, so $# is 2 and $1 is urgent, but first, already stored, does not change.`,code:`# ~/routeidentity/  ← current directory
# └── tools/
#     └── scan.sh
# tools/scan.sh contents:
#   echo "$0"
#   first=$1
#   shift
#   printf '%s|%s|%s\\n' "$first" "$#" "$1"
bash tools/scan.sh "Dock West" urgent batch`,choice_feedback:{"tools/scan.sh\nDock West|3|urgent":`Did you think $0 is also counted among the arguments, so three remain after shift?`,"tools/scan.sh\nDock West|3|Dock West":`Did you think shift doesn't change the remaining argument list, so the original count and first value stay?`,"tools/scan.sh\nurgent|2|urgent":`Did you think first keeps referring to $1, so it becomes urgent after shift?`}},"sh-python-14@v1":{title:`Shipping code and total written two ways`,prompt:`Choose the full output when the commands run in order from the starting state shown.`,hints:[`Compare the kinds of values on each side of + in the two print lines.`,`Write down separately the text that arrives in the program and the numbers after int.`],explanation:`On the command line, 04 and 3 are strings in sys.argv. The first + joins the two pieces of text into 043. The second line converts them to 4 and 3 with int and adds them, giving 7. The shell does not strip the leading 0 from arguments that look like numbers.`,code:`# ~/parcelcodes/  ← current directory
# └── join.py
# join.py contents:
#   import sys
#   print(sys.argv[1] + sys.argv[2])
#   print(int(sys.argv[1]) + int(sys.argv[2]))
python3 join.py 04 3`,choice_feedback:{"7\n7":`Did you think arguments written like numbers arrive in Python as integers, so both + signs add?`,"043\n043":`Did you think the input text stays the same even after int is called, so both + signs join text?`,"43\n7":`Did you think the shell strips the leading 0 from a number-shaped argument, so the first line is 43 too?`}},"sh-text-15@v1":{title:`Larger of two per-site pass counts`,prompt:`Choose the full output when the commands run in order from the starting state shown.`,hints:[`Check what unit grep counts in for each file.`,`First write down the two intermediate lines grep produces, then apply the sort and the last-line selection.`],explanation:`-c counts, separately for each file, the number of lines containing PASS, not the number of times it appears. early gives 3 and late gives 2, and -h removes the file names. Sorted numerically as 2, 3, the last line is 3. A line with PASS twice still counts as one line.`,code:`# ~/sitecounts/  ← current directory
# ├── early.log
# └── late.log
# early.log contents:
#   PASS PASS crate=A
#   HOLD crate=B
#   PASS crate=C
#   PASS crate=D
#   HOLD crate=E
# late.log contents:
#   HOLD crate=F
#   PASS crate=G
#   HOLD crate=H
#   PASS crate=I
#   HOLD crate=J
grep -hc PASS early.log late.log |
  sort -n | tail -n 1`,choice_feedback:{5:`Did you think -c gives a single total of matching lines across the files, making 5?`,4:`Did you think -c also counts repeats within a line, so early's 4 is the larger value?`,2:`Did you think sort doesn't apply to piped lines, so the last file's 2 remains?`}},"sh-words-15@v1":{title:`Loop list versus files created mid-loop`,prompt:`Choose the full output when the commands run in order from the starting state shown.`,hints:[`See how many times *.csv appears in the code and when each one runs.`,`Write down separately the list of values the loop received when it started and the actual file list read at the end.`],explanation:`When for starts, *.csv expands into two values, dock.csv and route.csv. Creating added.csv inside the loop does not add it to those two already fixed values. The separate *.csv in the final printf expands again at that moment and shows three files. cat's output goes to added.csv, so only each f's name appears on screen.`,code:`# ~/freshroster/  ← current directory
# ├── dock.csv
# └── route.csv
# dock.csv contents:
#   dock=west
# route.csv contents:
#   route=coast
for f in *.csv; do
  echo "$f"
  cat "$f" > added.csv
done
echo "list"
printf '%s\\n' *.csv`,choices:[`dock.csv
route.csv
added.csv
list
added.csv
dock.csv
route.csv`,`route.csv
dock.csv
list
route.csv
dock.csv
added.csv`,`dock.csv
route.csv
list
dock.csv
route.csv`,`dock.csv
route.csv
list
added.csv
dock.csv
route.csv`],answer:`dock.csv
route.csv
list
added.csv
dock.csv
route.csv`,choice_feedback:{"dock.csv\nroute.csv\nadded.csv\n목록\nadded.csv\ndock.csv\nroute.csv":`Did you think a CSV created during the loop is automatically added to the end of the current loop list?`,"route.csv\ndock.csv\n목록\nroute.csv\ndock.csv\nadded.csv":`Did you think file patterns expand in reverse name order, so both lists are reversed?`,"dock.csv\nroute.csv\n목록\ndock.csv\nroute.csv":`Did you think the same pattern reuses the first expanded list throughout the script, so added.csv doesn't appear at the end either?`}},"sh-errors-14@v1":{title:`Shipping receipts to keep after a crash`,prompt:`You want to keep all five receipt rows in receipt.txt and keep the Python error record separately in fault.log. The tail below shows only the last line of the error on screen, and the audit record must also remain. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`Distinguish the rows already printed before the error from the stream the error information comes out on.`,`For each option, trace to the end which command writes to receipt.txt last.`],explanation:`Python writes the five receipt rows to standard output, then stops at pending, which can't be converted to an integer. The rows already written don't disappear, and the traceback comes out on standard error. Sending the two streams to different files keeps the full receipt and the error record separately. Reading only the last line of the error afterwards must not overwrite the original receipt. Writing all the normal output to the not-yet-existing receipt with tee -a gives the same result.`,code:`# ~/partialreceipt/  ← current directory
# └── check.py
# check.py contents:
#   import sys
#   print('crate=A qty=2')
#   print('crate=B qty=4')
#   print('crate=C qty=1')
#   print('crate=D qty=5')
#   print('crate=E qty=3')
#   int(sys.argv[1])
echo "review=start" > audit.txt
____
echo "review=end" >> audit.txt
tail -n 1 fault.log
cat receipt.txt
cat audit.txt`,option_explanations:[`It overwrites the receipt with the last line of the error, losing the five rows.`,`It keeps all the normal output and the error record in separate files.`,`It names a destination for each stream, leaving the same two files.`,`tee writes all the normal output to a new receipt, and the error is kept separately.`,`Only the last line of standard output is kept in the receipt.`]},"sh-files-15@v1":{title:`Replacing only where the review box is empty`,prompt:`The same blank command runs at two sites. Only at ready, where review is empty, should live.csv be replaced with next.csv and the name next.csv disappear. At held, which has a review note, the folder and every file must stay as they are. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`First compare whether review is in the same state at both sites.`,`Check separately whether the first command succeeds, whether the next command runs, and whether the source file remains.`],explanation:`rmdir deletes review only when it is empty. At held it fails because of the review note, so the replacement after && is skipped and all existing files remain. At ready it succeeds, so next.csv is moved onto live.csv, replacing the old live, and the name next disappears. A semicolon continues even after a failure, and || does the opposite, running on failure. cp leaves next in place.`,code:`# ~/releasegate/  ← current directory
# ├── held/
# │   ├── review/
# │   │   └── note.txt
# │   ├── live.csv
# │   └── next.csv
# └── ready/
#     ├── review/
#     ├── live.csv
#     └── next.csv
# held/review/note.txt contents:
#   approval=waiting
# held/live.csv contents:
#   crate=A qty=2
#   crate=B qty=4
#   crate=C qty=1
#   crate=D qty=5
#   crate=E qty=3
# held/next.csv contents:
#   batch=A qty=2
#   batch=B qty=4
#   batch=C qty=1
#   batch=D qty=5
#   batch=E qty=3
# ready/live.csv contents:
#   crate=A qty=2
#   crate=B qty=4
#   crate=C qty=1
#   crate=D qty=5
#   crate=E qty=3
# ready/next.csv contents:
#   batch=A qty=2
#   batch=B qty=4
#   batch=C qty=1
#   batch=D qty=5
#   batch=E qty=3
echo "release=start" > audit.txt
cd held
____
cd ../ready
____
cd ..
rm audit.txt`,option_explanations:[`It replaces live even though held's review remains.`,`It deletes the review note too and replaces at both sites.`,`It replaces only at held, where removing the review box failed.`,`It moves the candidate into place only where the review box is empty, keeping the other site intact.`,`It replaces with a copy of ready's candidate, so next.csv remains.`]},"sh-chain-15@v1":{title:`Handing over partial receipts and a failure status`,prompt:`You want to keep the five receipt rows the producer printed before failing, sorted, in captured.csv, and keep its failure status in status. The audit record must also remain. Other intermediate files after the blank are fine. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`Look separately at the fact that the lines came out normally and whether the run succeeded.`,`Trace which command's result $? holds at the exact moment it is assigned to status.`],explanation:`The producer prints five rows, then fails with 3. A default pipeline reports the last stage, sort, which succeeded, so it is 0. Turning on pipefail, or running the producer separately first to keep its failure status and then sorting, keeps both 3 and the sorted copy. Saving the status after running true changes it to that success status. Turning pipefail off after saving does not change the 3 stored in the variable.`,code:`# ~/partialsort/  ← current directory
# └── emit.py
# emit.py contents:
#   import sys
#   print('crate=E qty=3')
#   print('crate=D qty=5')
#   print('crate=C qty=1')
#   print('crate=B qty=4')
#   print('crate=A qty=2')
#   sys.exit(3)
set +o pipefail
echo "audit=start" > audit.txt
____
echo "audit=end" >> audit.txt
echo "status=$status"
cat captured.csv
cat audit.txt`,option_explanations:[`It keeps the success status of the final sort, missing the producer's failure.`,`It keeps both the pipeline's failure status and the sorted partial output.`,`It saves true's success status afterwards, missing the failure.`,`It keeps the producer's status first, then sorts the partial output.`,`The saved value stays even when the setting is turned off after saving the failure status.`]},"sh-find-15@v1":{title:`Collecting PASS lines from all scan files`,prompt:`You want to collect and sort only the lines containing PASS from every CSV in scans. Hidden files and files in deeper folders must be included, and no file name may be added before the lines. The audit record must also remain. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`Distinguish whether the lines passing through the pipe are file paths or file contents.`,`Check what prefix grep adds when it reads several files together, and the coverage of hidden and deeper files.`],explanation:`find also finds hidden files and deeper files and passes the actual file paths to the command it runs. Reading each file's PASS lines with grep -h, or gathering them with cat first and then grepping, gets only the contents without file name prefixes. Running grep directly on find's results only checks the file names. grep given several files at once adds the file names unless -h is used.`,code:`# ~/scanreceipts/  ← current directory
# └── scans/
#     ├── .held.csv
#     ├── open.csv
#     └── deep/
#         └── late.csv
# scans/.held.csv contents:
#   PASS crate=A
#   WAIT crate=B
# scans/open.csv contents:
#   PASS crate=C
#   WAIT crate=D
# scans/deep/late.csv contents:
#   PASS crate=E
echo "audit=start" > audit.txt
____
echo "audit=end" >> audit.txt
cat audit.txt
find scans -type f > names.txt`,option_explanations:[`It finds every CSV and reads the matching lines without file name prefixes.`,`It looks for PASS in the file paths, not the contents, so it gets no lines.`,`It gathers the file contents first, then picks only the PASS lines and sorts them.`,`grep, given several files together, adds the file names in front.`,`It applies both search tests and collects the same PASS lines.`]},"sh-subst-15@v1":{title:`Capturing data and logging the read together`,prompt:`You want to put only the five rows of scan.csv in result and record read=yes once after the existing queued entry in audit.txt. The close entry that follows must also remain. Choose every command that meets this goal. Each option runs from the same starting state.`,hints:[`For each command, separate whether its text returns to the variable or is written to a file.`,`Check the variable's value and the actual file contents separately when the run inside the parentheses ends.`],explanation:`Command substitution stores standard output in result. The read entry appended to the file inside it is not standard output, so it doesn't mix into the value and remains in the actual file. Appending outside, before or after, works the same. A mark written to the file with tee and also sent to the screen mixes into the value too, and writing with > erases the existing queued entry.`,code:`# ~/readreceipt/  ← current directory
# ├── scan.csv
# └── audit.txt
# scan.csv contents:
#   crate=A qty=2
#   crate=B qty=4
#   crate=C qty=1
#   crate=D qty=5
#   crate=E qty=3
# audit.txt contents:
#   queued=yes
echo "open=yes" > marker.txt
____
echo "close=yes" >> audit.txt
echo "$result"
cat audit.txt
cat marker.txt > /dev/null`,option_explanations:[`Only the data becomes the value, and the read entry appended to the file remains.`,`It records the read mark in the file first, then captures only the data output.`,`tee writes to both the file and the screen, so read=yes also mixes into the value.`,`It erases the existing queued entry, so the audit history is lost.`,`After storing the data, it appends the read mark to the file, keeping the two results apart.`]}};export{e as default};