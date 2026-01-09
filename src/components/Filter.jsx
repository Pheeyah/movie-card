import React from "react"

const Filter = ({ searchTitle, setSearchTitle, searchRating, setSearchRating }) => {
  return (
    <div style={{ margin: "20px", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Search by title..."
        value={searchTitle}
        onChange={(e) => setSearchTitle(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />
      <input
        type="number"
        placeholder="Minimum rating"
        value={searchRating}
        onChange={(e) => setSearchRating(e.target.value)}
        min="0"
        max="5"
        style={{ padding: "5px" }}
      />
    </div>
  )
}

export default Filter