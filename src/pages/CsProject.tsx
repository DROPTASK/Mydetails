import { Download, FileCode2, FileText } from "lucide-react";

const PROJECT_PDF_PATH =
  "/assets/aistudio/Library_Management_System_Project_File__22_Pages__933c2667.pdf";
const PROJECT_PY_PATH = "/library_files.py";

export const LIBRARY_MANAGEMENT_PYTHON_CODE = `# Library Management System
# Class 12 Computer Science Project
# Made by - VANSH KUMAR (Class - XII-B , BBSSM SSS , Meerut)

import pickle   # for binary file
import csv      # for csv file
import os       # to check if file is there

# ---------------------------------------------
# files used in this project
# books.dat    -> binary file  (books)
# members.csv  -> csv file     (members)
# issue.txt    -> text file    (issued books)
# ---------------------------------------------


# this function reads all books from binary file and gives a list
def read_books():
    books = []
    if os.path.exists("books.dat") == False:    # file not made yet
        return books
    f = open("books.dat", "rb")
    try:
        while True:
            r = pickle.load(f)      # read one record
            books.append(r)         # add in list
    except EOFError:                # file is finished
        f.close()
    return books


# this function writes the full list back in binary file
def write_books(books):
    f = open("books.dat", "wb")     # wb = old data is deleted
    for r in books:
        pickle.dump(r, f)
    f.close()


# 1. add a book
def add_book():
    bid = int(input("Enter book id: "))
    name = input("Enter book name: ")
    author = input("Enter author name: ")
    qty = int(input("Enter quantity: "))
    books = read_books()
    for b in books:
        if b[0] == bid:             # same id is not allowed
            print("This id is already there")
            return
    f = open("books.dat", "ab")     # ab = add at end of binary file
    pickle.dump([bid, name, author, qty], f)
    f.close()
    print("Book added")


# 2. show all books
def show_books():
    books = read_books()
    if len(books) == 0:
        print("No books")
    else:
        print("ID  NAME  AUTHOR  QUANTITY")
        for b in books:
            print(b[0], b[1], b[2], b[3])


# 3. search a book by name
def search_book():
    name = input("Enter book name to search: ")
    books = read_books()
    found = 0
    for b in books:
        if b[1].lower() == name.lower():
            print(b[0], b[1], b[2], b[3])
            found = 1
    if found == 0:
        print("Book not found")


# 4. delete a book
def delete_book():
    bid = int(input("Enter book id to delete: "))
    books = read_books()
    new_books = []
    found = 0
    for b in books:
        if b[0] == bid:
            found = 1               # do not copy this book
        else:
            new_books.append(b)
    write_books(new_books)
    if found == 1:
        print("Book deleted")
    else:
        print("Book not found")


# 5. add a member (csv file)
def add_member():
    mid = input("Enter member id: ")
    name = input("Enter member name: ")
    phone = input("Enter phone number: ")
    f = open("members.csv", "a", newline="")    # a = append
    w = csv.writer(f)
    w.writerow([mid, name, phone])
    f.close()
    print("Member added")


# 6. show all members
def show_members():
    if os.path.exists("members.csv") == False:
        print("No members")
        return
    f = open("members.csv", "r")
    r = csv.reader(f)
    print("ID  NAME  PHONE")
    for row in r:
        print(row[0], row[1], row[2])
    f.close()


# 7. issue a book (text file)
def issue_book():
    bid = int(input("Enter book id: "))
    mid = input("Enter member id: ")
    books = read_books()
    found = 0
    for b in books:
        if b[0] == bid:
            found = 1
            if b[3] > 0:
                b[3] = b[3] - 1     # one copy less
                write_books(books)
                f = open("issue.txt", "a")
                f.write(str(bid) + "," + mid + "\\n")
                f.close()
                print("Book issued")
            else:
                print("Book is not available")
    if found == 0:
        print("Book not found")


# 8. return a book
def return_book():
    bid = input("Enter book id: ")
    mid = input("Enter member id: ")
    if os.path.exists("issue.txt") == False:
        print("No book is issued")
        return
    f = open("issue.txt", "r")
    lines = f.readlines()           # list of all lines
    f.close()
    line = bid + "," + mid + "\\n"
    if line in lines:
        lines.remove(line)          # remove only one line
        f = open("issue.txt", "w")
        f.writelines(lines)
        f.close()
        books = read_books()
        for b in books:
            if b[0] == int(bid):
                b[3] = b[3] + 1     # one copy more
        write_books(books)
        print("Book returned")
    else:
        print("This record is not found")


# 9. show issued books
def show_issued():
    if os.path.exists("issue.txt") == False:
        print("No book is issued")
        return
    f = open("issue.txt", "r")
    print("BOOK ID , MEMBER ID")
    for line in f:
        print(line.strip())
    f.close()


# 10. report
def report():
    books = read_books()
    total = 0
    for b in books:
        total = total + b[3]
    print("Total titles =", len(books))
    print("Total copies =", total)


# ---------------- main menu ----------------
while True:
    print()
    print("===== LIBRARY MANAGEMENT SYSTEM =====")
    print("1. Add book")
    print("2. Show books")
    print("3. Search book")
    print("4. Delete book")
    print("5. Add member")
    print("6. Show members")
    print("7. Issue book")
    print("8. Return book")
    print("9. Show issued books")
    print("10. Report")
    print("0. Exit")
    ch = int(input("Enter your choice: "))

    if ch == 1:
        add_book()
    elif ch == 2:
        show_books()
    elif ch == 3:
        search_book()
    elif ch == 4:
        delete_book()
    elif ch == 5:
        add_member()
    elif ch == 6:
        show_members()
    elif ch == 7:
        issue_book()
    elif ch == 8:
        return_book()
    elif ch == 9:
        show_issued()
    elif ch == 10:
        report()
    elif ch == 0:
        print("Thank you")
        break
    else:
        print("Wrong choice")`;

export function CsProject() {
  const codeLines = LIBRARY_MANAGEMENT_PYTHON_CODE.split("\n");

  return (
    <div
      className="min-h-dvh w-full px-4 py-8 sm:py-12"
      style={{ background: "var(--bg)", color: "var(--ink)" }}
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="border-b border-[var(--hairline)] pb-6 space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--muted)]">
            Class 12 Computer Science (083) • Practical Project
          </p>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[var(--ink)]">
            Library Management System
          </h1>
          <p className="text-sm text-[var(--muted)]">
            Python File-Handling Project (Binary <code className="font-mono text-[var(--ink)]">books.dat</code>, CSV <code className="font-mono text-[var(--ink)]">members.csv</code> &amp; Text <code className="font-mono text-[var(--ink)]">issue.txt</code>)
          </p>
        </header>

        {/* Only 2 Download Buttons: Project File & Project Code */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={PROJECT_PDF_PATH}
            download="Library_Management_System_Project_File.pdf"
            className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] border border-[var(--ink)] shadow-sm transition-transform active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[var(--accent-ink)]/10 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-base font-extrabold tracking-tight truncate">
                  Project File
                </div>
                <div className="text-xs opacity-75 font-mono truncate">
                  Library_Management_System.pdf
                </div>
              </div>
            </div>
            <Download className="w-5 h-5 shrink-0" />
          </a>

          <a
            href={PROJECT_PY_PATH}
            download="library_files.py"
            className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-[var(--surface)] text-[var(--ink)] border border-[var(--ink)] shadow-sm transition-transform active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[var(--surface-2)] border border-[var(--hairline)] flex items-center justify-center shrink-0">
                <FileCode2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-base font-extrabold tracking-tight truncate">
                  Project Code
                </div>
                <div className="text-xs text-[var(--muted)] font-mono truncate">
                  library_files.py
                </div>
              </div>
            </div>
            <Download className="w-5 h-5 shrink-0" />
          </a>
        </section>

        {/* Preview 1: Python Source Code (library_files.py) */}
        <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] overflow-hidden shadow-xs">
          <div className="px-4 py-3 border-b border-[var(--hairline)] bg-[var(--surface-2)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-[var(--ink)]" />
              <span className="text-xs font-mono font-bold text-[var(--ink)]">
                library_files.py — Python Code Preview
              </span>
            </div>
            <span className="text-[11px] font-mono text-[var(--muted)]">
              {codeLines.length} lines
            </span>
          </div>

          <div className="overflow-x-auto p-4 text-xs sm:text-[13px] font-mono leading-relaxed">
            <table className="w-full border-collapse">
              <tbody>
                {codeLines.map((line, index) => (
                  <tr key={index} className="hover:bg-[var(--surface-2)]/60">
                    <td className="select-none pr-4 text-right text-[var(--muted)] opacity-60 w-9 align-top">
                      {index + 1}
                    </td>
                    <td className="whitespace-pre text-[var(--ink)]">
                      {line || " "}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Preview 2: Project File PDF Preview */}
        <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] overflow-hidden shadow-xs">
          <div className="px-4 py-3 border-b border-[var(--hairline)] bg-[var(--surface-2)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[var(--ink)]" />
              <span className="text-xs font-mono font-bold text-[var(--ink)]">
                Project File Preview (PDF)
              </span>
            </div>
            <span className="text-[11px] font-mono text-[var(--muted)]">
              Library Management System
            </span>
          </div>
          <div className="w-full h-[640px] bg-[var(--surface-2)]">
            <iframe
              src={PROJECT_PDF_PATH}
              title="Library Management System Project File PDF"
              className="w-full h-full border-0"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
