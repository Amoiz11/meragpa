'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Plus, Edit2, Trash2, LogOut } from 'lucide-react';
import UniversityForm from './UniversityForm';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [universities, setUniversities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingUniv, setEditingUniv] = useState<any | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    fetchUniversities();
  }, []);

  const fetchUniversities = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('universities')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error && data) {
      setUniversities(data);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this university?')) {
      await supabase.from('universities').delete().eq('id', id);
      fetchUniversities();
    }
  };

  const handleAdd = () => {
    setEditingUniv(null);
    setIsFormOpen(true);
  };

  const handleEdit = (univ: any) => {
    setEditingUniv(univ);
    setIsFormOpen(true);
  };

  if (loading) {
    return <div className="p-8 text-center">Loading universities...</div>;
  }

  if (isFormOpen) {
    return (
      <div className="max-w-4xl mx-auto p-4 sm:p-8">
        <Button variant="outline" onClick={() => setIsFormOpen(false)} className="mb-6">
          &larr; Back to List
        </Button>
        <UniversityForm 
          university={editingUniv} 
          onSuccess={() => {
            setIsFormOpen(false);
            fetchUniversities();
          }} 
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-heading font-bold text-[#14121F]">Universities</h1>
        <div className="flex gap-4">
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
          <Button onClick={handleAdd} className="gap-2">
            <Plus className="w-4 h-4" />
            Add University
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-[#14121F]/10 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#F6F4FE] border-b border-[#14121F]/10">
            <tr>
              <th className="p-4 font-semibold text-[#14121F]">Logo</th>
              <th className="p-4 font-semibold text-[#14121F]">Name</th>
              <th className="p-4 font-semibold text-[#14121F]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {universities.map((univ) => (
              <tr key={univ.id} className="border-b border-[#14121F]/10 last:border-0 hover:bg-[#F6F4FE]/50 transition-colors">
                <td className="p-4">
                  {univ.logo_url ? (
                    <img src={univ.logo_url} alt={univ.name} className="w-12 h-12 object-contain rounded" />
                  ) : (
                    <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">No Logo</div>
                  )}
                </td>
                <td className="p-4 font-medium text-[#14121F]">{univ.name}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(univ)} className="p-2 text-[#7C6FEA] hover:bg-[#F6F4FE] rounded transition-colors" title="Edit">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(univ.id)} className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {universities.length === 0 && (
              <tr>
                <td colSpan={3} className="p-8 text-center text-gray-500">
                  No universities found. Add one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
