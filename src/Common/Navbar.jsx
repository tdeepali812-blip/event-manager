import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <div style={styles.navBrand}>
        <span style={styles.brand}>📅 Event Manager</span>
      </div>
      <ul style={styles.navList}>
        <li style={styles.navItem}>
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              ...styles.navLink,
              ...(isActive ? styles.activeNavLink : {}),
            })}
          >
            📊 Calendar View
          </NavLink>
        </li>
        <li style={styles.navItem}>
          <NavLink
            to="/add-event"
            style={({ isActive }) => ({
              ...styles.navLink,
              ...(isActive ? styles.activeNavLink : {}),
            })}
          >
            ➕ Add Event
          </NavLink>
        </li>
        <li style={styles.navItem}>
          <NavLink
            to="/event-list"
            style={({ isActive }) => ({
              ...styles.navLink,
              ...(isActive ? styles.activeNavLink : {}),
            })}
          >
            📝 Event List
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

const styles = {
  navbar: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '15px 30px',
    boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
  },
  navBrand: {
    display: 'flex',
    alignItems: 'center',
  },
  brand: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: '1px',
  },
  navList: {
    listStyleType: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    flex: 1,
  },
  navItem: {
    margin: '0',
  },
  navLink: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '600',
    padding: '10px 20px',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    display: 'block',
    letterSpacing: '0.5px',
  },
  activeNavLink: {
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    boxShadow: '0 5px 15px rgba(255, 255, 255, 0.2)',
    transform: 'translateY(-2px)',
  },
};

export default Navbar;
