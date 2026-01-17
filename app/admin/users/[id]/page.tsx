// app/admin/users/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function EditUserPage({ params }: { params: { id: string } }) {
  const [user, setUser] = useState<{ name: string; email: string; role: string }>({ name: '', email: '', role: 'user' });

  useEffect(() => {
    // Fetch user data
    fetch(`/api/users/${params.id}`)
      .then(res => res.json())
      .then(data => setUser(data.user));
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`/api/users/${params.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    alert('User updated!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
        placeholder="Full Name"
        required
      />
      <Input
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="Email"
        type="email"
        required
      />
      <select
        value={user.role}
        onChange={(e) => setUser({ ...user, role: e.target.value })}
        className="w-full p-2 border rounded"
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <Button type="submit">Save Changes</Button>
    </form>
  );
}