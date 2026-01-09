import React, { useState } from "react"

const AddMovie = ({addMovie}) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [posterURL, setPosterURL] = useState("")
  const [rating, setRating] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title || !description || !posterURL || !rating) return

    addMovie({ title, description, posterURL, rating: Number(rating) })

    
    setTitle("")
    setDescription("")
    setPosterURL("")
    setRating("")
  }

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "center", margin: "20px" }}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />
      <input
        type="text"
        placeholder="Poster URL"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />
      <input
        type="number"
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        min="0"
        max="5"
        style={{ margin: "5px", padding: "5px" }}
      />
      <button type="submit" style={{ margin: "5px", padding: "5px" }}>Add Movie</button>
    </form>
  )
}

export default AddMovie