# Library Management System
# Class 12 Computer Science Project
# Made by - (Student Name)
# This program uses files only (no database)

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
                f.write(str(bid) + "," + mid + "\n")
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
    line = bid + "," + mid + "\n"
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
        print("Wrong choice")
