export default function UsersPage() {
  return (
    <div>

      <div className="dash-stats-grid">
        <div className="dash-stat-card">
          <div className="dash-stat-value">1,234</div>
          <div className="dash-stat-label">Total Users</div>
        </div>
        <div className="dash-stat-card">
          <div className="dash-stat-value">56</div>
          <div className="dash-stat-label">Active Now</div>
        </div>
        <div className="dash-stat-card">
          <div className="dash-stat-value">12</div>
          <div className="dash-stat-label">New Today</div>
        </div>
        <div className="dash-stat-card">
          <div className="dash-stat-value">98%</div>
          <div className="dash-stat-label">Satisfaction</div>
        </div>
      </div>

      {/* Table */}
      <div className="dash-card">
        <div className="dash-table-container">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>John Doe</td>
                <td>john@example.com</td>
                <td>Admin</td>
                <td>Active</td>
                <td>
                  <button className="dash-btn dash-btn-secondary dash-text-sm">Edit</button>
                </td>
              </tr>
              <tr>
                <td>Jane Smith</td>
                <td>jane@example.com</td>
                <td>User</td>
                <td>Active</td>
                <td>
                  <button className="dash-btn dash-btn-secondary dash-text-sm">Edit</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}