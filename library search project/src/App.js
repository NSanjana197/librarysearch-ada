import React, { useState, useMemo } from 'react';
import './App.css';

const App = () => {

  // ---------------- LIBRARY DATA ----------------
  const [books, setBooks] = useState([]);

  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [stats, setStats] = useState("");

  // NEW BOOK STATE
  const [newBook, setNewBook] = useState({
    isbn: "",
    title: "",
    author: "",
    fineRate: ""
  });

  const [greedyResult, setGreedyResult] = useState(null);

  // ---------------- BINARY SEARCH ----------------
  const binarySearch = (arr, target) => {

    let low = 0;
    let high = arr.length - 1;
    let steps = 0;

    while (low <= high) {

      steps++;

      let mid = Math.floor((low + high) / 2);

      if (
        arr[mid].title.toLowerCase() === target.toLowerCase()
      ) {
        return { book: arr[mid], steps };
      }

      if (
        arr[mid].title.toLowerCase() <
        target.toLowerCase()
      ) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    return { book: null, steps };
  };

  // ---------------- HASH TABLE ----------------
  const bookHashTable = useMemo(() => {

    const table = {};

    books.forEach(book => {
      table[book.isbn] = book;
    });

    return table;

  }, [books]);

  // ---------------- SORT RACE ----------------
  const runSortingRace = () => {

    let bubbleCount = 0;

    let tempArr = [...books];

    for (let i = 0; i < tempArr.length; i++) {

      for (let j = 0; j < tempArr.length - i - 1; j++) {

        bubbleCount++;

        if (tempArr[j].title > tempArr[j + 1].title) {

          [tempArr[j], tempArr[j + 1]] =
          [tempArr[j + 1], tempArr[j]];
        }
      }
    }

    const quickSteps =
      books.length > 0
      ? Math.round(books.length * Math.log2(books.length))
      : 0;

    alert(
      `ADA SORT RACE:

Bubble Sort: ${bubbleCount} operations (O(n²))

Quick Sort: ~${quickSteps} operations (O(n log n))

Quick Sort is mathematically superior for larger datasets!`
    );
  };

  // ---------------- GREEDY ALGORITHM ----------------
  const runGreedyOptimizer = () => {

    if (books.length === 0) {

      setStats("No books available for greedy optimization.");
      setGreedyResult(null);

      return;
    }

    const highestFineBook =
      [...books].sort(
        (a, b) => b.fineRate - a.fineRate
      )[0];

    setGreedyResult(highestFineBook);

    setStats(
      "Greedy Algorithm: Highest fine selected first to minimize penalty."
    );
  };

  // ---------------- SEARCH ----------------
  const handleSearch = (type) => {

    if (!query) return;

    if (type === 'title') {

      const sortedBooks =
        [...books].sort(
          (a, b) => a.title.localeCompare(b.title)
        );

      const { book, steps } =
        binarySearch(sortedBooks, query);

      let linearSteps = 0;

      for (let i = 0; i < books.length; i++) {

        linearSteps++;

        if (
          books[i].title.toLowerCase() ===
          query.toLowerCase()
        ) {
          break;
        }
      }

      setResult(book);

      if (book) {

        const efficiency =
          linearSteps > 0
          ? Math.round(
              ((linearSteps - steps) / linearSteps) * 100
            )
          : 0;

        setStats(
          `ADA Analysis:
Binary Search (${steps} steps)
vs Linear Search (${linearSteps} steps)

${efficiency}% faster!`
        );

      } else {

        setStats("Book not found.");
      }

    } else {

      const book = bookHashTable[query];

      setResult(book);

      setStats(
        book
        ? "Hash Lookup: O(1) Constant Time Complexity"
        : "ISBN not found"
      );
    }
  };

  // ---------------- ADD BOOK ----------------
  const addBook = () => {

    if (
      !newBook.isbn ||
      !newBook.title ||
      !newBook.author ||
      !newBook.fineRate
    ) {
      return alert("Please fill all details!");
    }

    const updatedBooks = [
      ...books,
      {
        ...newBook,
        fineRate: Number(newBook.fineRate),
        isAvailable: true
      }
    ].sort((a, b) =>
      a.title.localeCompare(b.title)
    );

    setBooks(updatedBooks);

    setNewBook({
      isbn: "",
      title: "",
      author: "",
      fineRate: ""
    });

    setStats(
      "Book inserted successfully and sorted for Binary Search."
    );
  };

  // ---------------- TOGGLE STATUS ----------------
  const toggleStatus = (isbn) => {

    setBooks(
      books.map(book =>
        book.isbn === isbn
          ? {
              ...book,
              isAvailable: !book.isAvailable
            }
          : book
      )
    );
  };

  // ---------------- DELETE ----------------
  const deleteBook = (isbn) => {

    setBooks(
      books.filter(book => book.isbn !== isbn)
    );

    setResult(null);

    setStats("Book deleted successfully.");
  };

  // ---------------- UI ----------------
  return (

    <div className="container">

      <header>
        <h1>Library Optimizer Pro</h1>

        <p className="subtitle">
          IoT & Cyber Security Branch | VTU ADA Project
        </p>
      </header>

      {/* ADMIN PANEL */}

      <section className="card admin-panel">

        <h3>Librarian Dashboard (Insert)</h3>

        <div className="input-group">

          <input
            placeholder="ISBN"
            value={newBook.isbn}
            onChange={e =>
              setNewBook({
                ...newBook,
                isbn: e.target.value
              })
            }
          />

          <input
            placeholder="Title"
            value={newBook.title}
            onChange={e =>
              setNewBook({
                ...newBook,
                title: e.target.value
              })
            }
          />

          <input
            placeholder="Author"
            value={newBook.author}
            onChange={e =>
              setNewBook({
                ...newBook,
                author: e.target.value
              })
            }
          />

          <input
            type="number"
            placeholder="Fine Rate"
            value={newBook.fineRate}
            onChange={e =>
              setNewBook({
                ...newBook,
                fineRate: e.target.value
              })
            }
          />

          <button
            onClick={addBook}
            className="btn-add"
          >
            Add Book
          </button>

        </div>
      </section>

      {/* SEARCH PANEL */}

      <section className="search-panel">

        <input
          className="main-search"
          placeholder="Enter Book Title or ISBN..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="btn-group">

          <button
            onClick={() => handleSearch('title')}
            className="btn-binary"
          >
            Binary Search (ADA)
          </button>

          <button
            onClick={() => handleSearch('isbn')}
            className="btn-hash"
          >
            Hash Lookup (O1)
          </button>

        </div>
      </section>

      {/* STATS */}

      {stats && (
        <div className="stats-bar">
          {stats}
        </div>
      )}

      {/* ADA LAB */}

      <section className="card lab-zone">

        <h3>ADA Lab Mode: Algorithm Comparison</h3>

        <div className="btn-group">

          <button
            onClick={runSortingRace}
            className="btn-race"
          >
            Run Sorting Race
          </button>

          <button
            onClick={runGreedyOptimizer}
            className="btn-greedy"
          >
            Greedy Optimizer
          </button>

        </div>

        {greedyResult && (

          <div className="greedy-msg">

            💡 <strong>Greedy Choice:</strong>

            Return <u>{greedyResult.title}</u>
            first (Fine: ₹{greedyResult.fineRate}/day)

            to minimize total penalty.

          </div>
        )}
      </section>

      {/* SEARCH RESULT */}

      {result && (

        <div className="result-card">

          <div className="result-info">

            <h3>{result.title}</h3>

            <p>
              ISBN: {result.isbn}
            </p>

            <p>
              Author: {result.author}
            </p>

            <p>
              Fine: ₹{result.fineRate}/day
            </p>

            <p>
              Status:
              <span
                className={
                  result.isAvailable
                  ? 'tag-avail'
                  : 'tag-issued'
                }
              >
                {result.isAvailable
                  ? ' Available'
                  : ' Issued'}
              </span>
            </p>

          </div>

          <button
            onClick={() => deleteBook(result.isbn)}
            className="btn-del"
          >
            Delete
          </button>

        </div>
      )}

      {/* INVENTORY */}

      <section className="inventory">

        <h3>Library Inventory</h3>

        <div className="grid">

          {books.map(book => (

            <div
              key={book.isbn}
              className="list-item"
            >

              <div>
                <strong>{book.title}</strong>

                <p>
                  ISBN: {book.isbn}
                </p>

                <p>
                  Fine: ₹{book.fineRate}/day
                </p>
              </div>

              <button
                onClick={() =>
                  toggleStatus(book.isbn)
                }
                className="btn-status"
              >
                {book.isAvailable
                  ? "Issue"
                  : "Return"}
              </button>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default App;