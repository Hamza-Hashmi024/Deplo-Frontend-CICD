import React, { useEffect, useState } from "react";
import { GetAllContact } from "./Api/Api";

const GetContact = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await GetAllContact();
        
        setContacts(res.data || []);
      } catch (err) {
        console.error("Error fetching contacts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading contacts...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", fontWeight: "bold" }}>
        📋 Contact List
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#007bff", color: "white" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Email</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Message</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {contacts.length > 0 ? (
            contacts.map((contact) => (
              <tr key={contact._id}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {contact.name}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {contact.email}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {contact.message}
                </td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                  {new Date(contact.createdAt).toLocaleString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                style={{
                  textAlign: "center",
                  padding: "15px",
                  border: "1px solid #ddd",
                }}
              >
                No contacts found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default GetContact;
