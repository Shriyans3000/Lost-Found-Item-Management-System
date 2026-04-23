import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    itemName: "", description:"", type:"Lost", location:"", contactInfo:""
  });
  const [search, setSearch] = useState("");

  const fetchItems = async () => {
    const res = await API.get("/items");
    setItems(res.data);
  };

  useEffect(()=>{ fetchItems(); }, []);

  const addItem = async () => {
    await API.post("/items", form);
    fetchItems();
  };

  const deleteItem = async (id) => {
    await API.delete(`/items/${id}`);
    fetchItems();
  };

  const searchItems = async () => {
    const res = await API.get(`/items/search?name=${search}`);
    setItems(res.data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location = "/";
  };

  return (
    <div className="container mt-4">
      
      {/* Header */}
      <div className="d-flex justify-content-between mb-4">
        <h2>Lost & Found Dashboard</h2>
        <button className="btn btn-danger" onClick={logout}>Logout</button>
      </div>

      {/* Add Item */}
      <div className="card p-3 mb-4 shadow">
        <h5>Add Item</h5>
        <div className="row">
          <input className="form-control mb-2" placeholder="Item Name"
            onChange={(e)=>setForm({...form,itemName:e.target.value})}/>
          <input className="form-control mb-2" placeholder="Description"
            onChange={(e)=>setForm({...form,description:e.target.value})}/>
          <input className="form-control mb-2" placeholder="Location"
            onChange={(e)=>setForm({...form,location:e.target.value})}/>
          <input className="form-control mb-2" placeholder="Contact Info"
            onChange={(e)=>setForm({...form,contactInfo:e.target.value})}/>

          <select className="form-select mb-2"
            onChange={(e)=>setForm({...form,type:e.target.value})}>
            <option>Lost</option>
            <option>Found</option>
          </select>

          <button className="btn btn-primary" onClick={addItem}>Add Item</button>
        </div>
      </div>

      {/* Search */}
      <div className="d-flex mb-3">
        <input className="form-control me-2" placeholder="Search"
          onChange={(e)=>setSearch(e.target.value)} />
        <button className="btn btn-dark" onClick={searchItems}>Search</button>
      </div>

      {/* Items */}
      <div className="row">
        {items.map(item => (
          <div className="col-md-4 mb-3" key={item._id}>
            <div className="card p-3 shadow-sm">
              <h5>{item.itemName}</h5>
              <p>{item.description}</p>
              <p><b>{item.type}</b></p>
              <button className="btn btn-danger btn-sm"
                onClick={()=>deleteItem(item._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}