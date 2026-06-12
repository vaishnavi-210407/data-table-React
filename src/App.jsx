import React, { useMemo, useState } from "react";
import "./App.css";

const productsData = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Shoes", price: 2000, category: "Fashion" },
  { id: 3, name: "Phone", price: 30000, category: "Electronics" },
  { id: 4, name: "Watch", price: 4000, category: "Accessories" },
  { id: 5, name: "Bag", price: 1500, category: "Fashion" },
  { id: 6, name: "Headphones", price: 2500, category: "Electronics" },
  { id: 7, name: "T-Shirt", price: 800, category: "Fashion" },
  { id: 8, name: "Keyboard", price: 1800, category: "Electronics" },
  { id: 9, name: "Mouse", price: 1200, category: "Electronics" },
  { id: 10, name: "Perfume", price: 2200, category: "Beauty" },
];

function App() {

  const [products, setProducts] = useState(productsData);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // DELETE
  const handleDelete = (id) => {
    const filtered = products.filter((item) => item.id !== id);
    setProducts(filtered);
  };

  // EDIT
  const handleEdit = (id) => {
    const newName = prompt("Enter new product name");

    if (newName) {
      const updated = products.map((item) =>
        item.id === id ? { ...item, name: newName } : item
      );

      setProducts(updated);
    }
  };

  // FILTER + SEARCH + SORT
  const filteredProducts = useMemo(() => {

    let data = [...products];

    // SEARCH
    data = data.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );

    // FILTER
    if (category !== "All") {
      data = data.filter((item) => item.category === category);
    }

    // SORT
    if (sort === "low") {
      data.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      data.sort((a, b) => b.price - a.price);
    }

    return data;

  }, [products, search, sort, category]);

  // PAGINATION
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="container">

      <div className="main-box">

        <div className="layout">

          {/* SIDEBAR */}
          <div className="sidebar">

            <h2>Filters</h2>

            <select
              className="filter-select"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Accessories">Accessories</option>
              <option value="Beauty">Beauty</option>
            </select>

          </div>

          {/* CONTENT */}
          <div className="content">

            {/* TOPBAR */}
            <div className="topbar">

              {/* SEARCH */}
              <input
                type="text"
                placeholder="Search product..."
                className="search-input"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />

              {/* SORT */}
              <select
                className="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="">Sort By</option>
                <option value="low">Price Low to High</option>
                <option value="high">Price High to Low</option>
              </select>

            </div>

            {/* TABLE */}
            <div className="table-wrapper">

              <table>

                <thead>
                  <tr>
                    <th>No</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {currentProducts.map((item, index) => (

                    <tr key={item.id}>

                      <td>{startIndex + index + 1}</td>

                      <td>{item.name}</td>

                      <td>₹ {item.price}</td>

                      <td>{item.category}</td>

                      <td>

                        <div className="action-buttons">

                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(item.id)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(item.id)}
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* PAGINATION */}
            <div className="pagination">

              {[...Array(totalPages)].map((_, index) => (

                <button
                  key={index}
                  className={`page-btn ${
                    currentPage === index + 1 ? "active-page" : ""
                  }`}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;