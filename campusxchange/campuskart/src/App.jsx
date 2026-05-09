import { useState } from "react";

function App() {

  const [products, setProducts] = useState([
    {
      name: "Engineering Physics Book",
      price: "₹250",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136"
    },
    {
      name: "Used Laptop",
      price: "₹15000",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
    }
  ]);

  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");

  const addProduct = () => {

    const newProduct = {
      name: productName,
      price: productPrice,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
    };

    setProducts([...products, newProduct]);

    setProductName("");
    setProductPrice("");
  };

  return (
    <div style={{
      fontFamily: "Arial",
      backgroundColor: "#f3f4f6",
      minHeight: "100vh"
    }}>

      {/* Navbar */}
      <div style={{
        background: "linear-gradient(90deg, #1e3a8a, #2563eb)",
        color: "white",
        padding: "20px 40px"
      }}>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>

          <div style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #60a5fa, #2563eb)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "bold",
            fontSize: "20px"
          }}>
            C
          </div>

          <div>
            <div style={{
              fontSize: "24px",
              fontWeight: "bold",
              letterSpacing: "1px"
            }}>
              CampusKart
            </div>

            <div style={{
              fontSize: "12px",
              opacity: "0.8"
            }}>
              Smart Student Marketplace
            </div>
          </div>

        </div>

      </div>
{/* Student Verification Section */}
<div style={{
  margin: "30px 40px",
  backgroundColor: "white",
  borderRadius: "20px",
  padding: "25px",
  boxShadow: "0 0 20px rgba(0,0,0,0.05)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap"
}}>

  <div>
    <h2 style={{
      marginBottom: "10px",
      color: "#111827"
    }}>
      🔐 Verified Student Access
    </h2>

    <p style={{
      color: "#6b7280",
      maxWidth: "500px"
    }}>
      Only verified college students can buy, sell and communicate securely inside CampusKart.
    </p>
  </div>

  <div style={{
    marginTop: "15px"
  }}>

    <input
      type="email"
      placeholder="Enter college email"
      style={{
        padding: "12px",
        borderRadius: "10px",
        border: "1px solid #d1d5db",
        marginRight: "10px"
      }}
    />

    <button style={{
      background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
      color: "white",
      border: "none",
      padding: "12px 20px",
      borderRadius: "10px",
      fontWeight: "bold",
      cursor: "pointer"
    }}>
      Verify
    </button>

  </div>

</div>
      {/* Hero Section */}
      <div style={{
        padding: "60px 40px"
      }}>

        <h1 style={{
          fontSize: window.innerWidth < 768 ? "38px" : "60px",
          fontWeight: "bold",
          lineHeight: "1.1",
          color: "#111827",
          maxWidth: "700px"
        }}>
          Buy, Sell & Rent
          <span style={{
            background: "linear-gradient(90deg, #2563eb, #60a5fa)",
            WebkitBackgroundClip: "text",
            color: "transparent"
          }}>
            {" "}Smarter
          </span>
          {" "}on Campus
        </h1>

        <p style={{
          fontSize: "20px",
          color: "#4b5563",
          marginTop: "20px",
          maxWidth: "600px"
        }}>
          A trusted student marketplace where you can exchange books, gadgets, notes and essentials easily.
        </p>

        <div style={{
          marginTop: "30px",
          display: "flex",
          gap: "15px"
        }}>

          <button style={{
            background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
            color: "white",
            padding: "14px 28px",
            border: "none",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer"
          }}>
            Explore Marketplace
          </button>

          <button style={{
            backgroundColor: "white",
            padding: "14px 28px",
            borderRadius: "12px",
            border: "1px solid #d1d5db",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer"
          }}>
            Sell Product
          </button>

        </div>

      </div>
{/* AI Recommendation Section */}
<div style={{
  margin: "20px 40px",
  padding: "25px",
  borderRadius: "20px",
  background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
  color: "white",
  boxShadow: "0 0 20px rgba(37,99,235,0.3)"
}}>

  <h2 style={{
    fontSize: "28px",
    marginBottom: "10px"
  }}>
    🤖 AI Smart Recommendations
  </h2>

  <p style={{
    opacity: "0.9",
    marginBottom: "20px"
  }}>
    Personalized recommendations based on student interests and marketplace trends.
  </p>

  <div style={{
    display: "flex",
    gap: "15px",
    flexWrap: "wrap"
  }}>

    <div style={{
      backgroundColor: "rgba(255,255,255,0.15)",
      padding: "15px",
      borderRadius: "12px"
    }}>
      📘 Data Structures Notes
    </div>

    <div style={{
      backgroundColor: "rgba(255,255,255,0.15)",
      padding: "15px",
      borderRadius: "12px"
    }}>
      💻 Second-Hand Laptop
    </div>

    <div style={{
      backgroundColor: "rgba(255,255,255,0.15)",
      padding: "15px",
      borderRadius: "12px"
    }}>
      🧮 Scientific Calculator
    </div>

  </div>

</div>
      {/* Add Product */}
      <div style={{
        backgroundColor: "white",
        padding: "20px",
        margin: "20px 40px",
        borderRadius: "16px",
        boxShadow: "0 0 20px rgba(0,0,0,0.05)"
      }}>

        <h2>Add Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          style={{
            padding: "12px",
            marginRight: "10px",
            marginTop: "10px",
            borderRadius: "8px",
            border: "1px solid #d1d5db"
          }}
        />

        <input
          type="text"
          placeholder="Price"
          value={productPrice}
          onChange={(e) => setProductPrice(e.target.value)}
          style={{
            padding: "12px",
            marginRight: "10px",
            marginTop: "10px",
            borderRadius: "8px",
            border: "1px solid #d1d5db"
          }}
        />

        <button
          onClick={addProduct}
          style={{
            padding: "12px 24px",
            background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Add Product
        </button>

      </div>

      {/* Product Cards */}
      <div style={{
        display: "flex",
        gap: "20px",
        padding: "20px 40px",
        flexWrap: "wrap"
      }}>

        {products.map((product, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              padding: "15px",
              width: "240px",
              borderRadius: "16px",
              boxShadow: "0 0 20px rgba(0,0,0,0.08)"
            }}
          >

            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                borderRadius: "12px",
                height: "160px",
                objectFit: "cover"
              }}
            />

            <h3>{product.name}</h3>

            <p style={{
              color: "#2563eb",
              fontWeight: "bold"
            }}>
              {product.price}
            </p>

            <button
              style={{
                background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
                color: "white",
                padding: "10px",
                border: "none",
                borderRadius: "8px",
                width: "100%",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Contact Seller
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;