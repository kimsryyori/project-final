import { useEffect, useState } from "react";

import {
  collection,
  getDocs
} from "firebase/firestore";

import { db } from "../firebase/firebase";

import { Link } from "react-router-dom";

function AdminDashboard() {

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);


  // =====================================
  // LOAD DASHBOARD DATA
  // =====================================

  useEffect(() => {

    const loadDashboardData = async () => {

      try {

        // Load users
        const usersSnapshot =
          await getDocs(
            collection(db, "users")
          );

        const usersList =
          usersSnapshot.docs.map((document) => ({
            id: document.id,
            ...document.data()
          }));


        // Load products
        const productsSnapshot =
          await getDocs(
            collection(db, "products")
          );

        const productsList =
          productsSnapshot.docs.map((document) => ({
            id: document.id,
            ...document.data()
          }));


        // Load orders
        const ordersSnapshot =
          await getDocs(
            collection(db, "orders")
          );

        const ordersList =
          ordersSnapshot.docs.map((document) => ({
            id: document.id,
            ...document.data()
          }));


        setUsers(usersList);
        setProducts(productsList);
        setOrders(ordersList);

      } catch (error) {

        console.error(
          "Error loading dashboard:",
          error
        );

      } finally {

        setLoading(false);

      }

    };

    loadDashboardData();

  }, []);


  // =====================================
  // CALCULATE REVENUE
  // =====================================

  const totalRevenue = orders.reduce(
    (total, order) =>
      total + Number(order.total || 0),
    0
  );


  // =====================================
  // LOADING
  // =====================================

  if (loading) {

    return (
      <div className="admin-page">

        <h2>
          Loading Admin Dashboard... ☕
        </h2>

      </div>
    );

  }


  // =====================================
  // DASHBOARD
  // =====================================

  return (

    <div className="admin-page">

      {/* HEADER */}

      <div className="admin-page-header">

        <div>

          <h1>
            Admin Dashboard ⚙️
          </h1>

          <p>
            Manage your Cafe Shop
          </p>

        </div>

      </div>


      {/* =================================
          STATISTICS
      ================================= */}

      <div className="admin-stats">


        {/* USERS */}

        <div className="admin-stat-card">

          <div className="stat-icon">
            👥
          </div>

          <div>

            <h3>
              Total Users
            </h3>

            <strong>
              {users.length}
            </strong>

          </div>

        </div>


        {/* PRODUCTS */}

        <div className="admin-stat-card">

          <div className="stat-icon">
            ☕
          </div>

          <div>

            <h3>
              Total Products
            </h3>

            <strong>
              {products.length}
            </strong>

          </div>

        </div>


        {/* ORDERS */}

        <div className="admin-stat-card">

          <div className="stat-icon">
            🛍️
          </div>

          <div>

            <h3>
              Total Orders
            </h3>

            <strong>
              {orders.length}
            </strong>

          </div>

        </div>


        {/* REVENUE */}

        <div className="admin-stat-card">

          <div className="stat-icon">
            💰
          </div>

          <div>

            <h3>
              Total Revenue
            </h3>

            <strong>
              ${totalRevenue.toFixed(2)}
            </strong>

          </div>

        </div>

      </div>


      {/* =================================
          QUICK ACTIONS
      ================================= */}

      <div className="admin-section">

        <h2>
          Quick Actions
        </h2>


        <div className="admin-actions">


          <Link
            to="/admin/products"
            className="admin-action-btn"
          >
            ☕ Manage Products
          </Link>


          <Link
            to="/admin/orders"
            className="admin-action-btn"
          >
            🛍️ Manage Orders
          </Link>


          <Link
            to="/admin/users"
            className="admin-action-btn"
          >
            👥 Manage Users
          </Link>


        </div>

      </div>


      {/* =================================
          RECENT ORDERS
      ================================= */}

      <div className="admin-section">

        <div className="section-header">

          <h2>
            Recent Orders
          </h2>

          <Link to="/admin/orders">
            View All →
          </Link>

        </div>


        {orders.length === 0 ? (

          <div className="empty-admin">

            <h3>
              No orders yet 📦
            </h3>

            <p>
              Orders will appear here.
            </p>

          </div>

        ) : (

          <div className="admin-order-list">

            {orders
              .slice(0, 5)
              .map((order) => (

                <div
                  className="admin-order"
                  key={order.id}
                >

                  <div>

                    <strong>
                      Order #{order.id.slice(0, 6)}
                    </strong>

                    <p>
                      {order.name || "Customer"}
                    </p>

                  </div>


                  <div>

                    <strong>
                      $
                      {Number(
                        order.total || 0
                      ).toFixed(2)}
                    </strong>

                  </div>


                  <div>

                    <span className="order-status">
                      {order.status || "Pending"}
                    </span>

                  </div>

                </div>

              ))}

          </div>

        )}

      </div>


      {/* =================================
          RECENT PRODUCTS
      ================================= */}

      <div className="admin-section">

        <div className="section-header">

          <h2>
            Products
          </h2>

          <Link to="/admin/products">
            Manage →
          </Link>

        </div>


        {products.length === 0 ? (

          <div className="empty-admin">

            <p>
              No products available.
            </p>

          </div>

        ) : (

          <div className="admin-mini-products">

            {products
              .slice(0, 6)
              .map((product) => (

                <div
                  className="admin-mini-product"
                  key={product.id}
                >

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <div>

                    <h3>
                      {product.name}
                    </h3>

                    <p>
                      {product.category}
                    </p>

                    <strong>
                      $
                      {Number(
                        product.price
                      ).toFixed(2)}
                    </strong>

                  </div>

                </div>

              ))}

          </div>

        )}

      </div>

    </div>

  );

}

export default AdminDashboard;