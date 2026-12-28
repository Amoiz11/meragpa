'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { DEFAULT_GRADING_SCALE } from '@/lib/constants';
import { Plus, Trash2 } from 'lucide-react';

export default function UniversityForm({ university, onSuccess }: { university?: any, onSuccess: () => void }) {
  const [name, setName] = useState(university?.name || '');
  const [logoUrl, setLogoUrl] = useState(university?.logo_url || '');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [gradingScale, setGradingScale] = useState<any[]>(university?.grading_scale || DEFAULT_GRADING_SCALE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const supabase = createClient();

  const handleScaleChange = (index: number, field: string, value: number) => {
    const newScale = [...gradingScale];
    newScale[index] = { ...newScale[index], [field]: value };
    setGradingScale(newScale);
  };

  const addScaleRow = () => {
    setGradingScale([...gradingScale, { minPercentage: 0, maxPercentage: 0, gradePoint: 0 }]);
  };

  const removeScaleRow = (index: number) => {
    setGradingScale(gradingScale.filter((_, i) => i !== index));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let finalLogoUrl = logoUrl;

      // Upload new logo if provided
      if (logoFile) {
        const fileExt = logoFile.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError, data } = await supabase.storage
          .from('university-logos')
          .upload(filePath, logoFile);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('university-logos')
          .getPublicUrl(filePath);
          
        finalLogoUrl = publicUrl;
      }

      const payload = {
        name,
        logo_url: finalLogoUrl,
        grading_scale: gradingScale
      };

      if (university?.id) {
        const { error } = await supabase
          .from('universities')
          .update(payload)
          .eq('id', university.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('universities')
          .insert([payload]);
        if (error) throw error;
      }

      onSuccess();
    } catch (err: any) {
      setError(err.message || 'An error occurred while saving.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-[#14121F]/10">
      <h2 className="text-2xl font-heading font-bold text-[#14121F] mb-6">
        {university ? 'Edit University' : 'Add University'}
      </h2>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        <div className="space-y-4">
          <Input
            label="University Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="e.g. NUST"
          />
          
          <div>
            <label className="text-sm font-medium text-[#161329] mb-1 block">Logo Image</label>
            {logoUrl && !logoFile && (
              <div className="mb-2">
                <img src={logoUrl} alt="Current Logo" className="h-16 object-contain rounded border p-1" />
              </div>
            )}
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-xl file:border-0
                file:text-sm file:font-semibold
                file:bg-[#F6F4FE] file:text-[#7C6FEA]
                hover:file:bg-[#7C6FEA]/10
                cursor-pointer"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-[#14121F]">Grading Scale</h3>
            <Button type="button" variant="outline" size="sm" onClick={addScaleRow} className="gap-2">
              <Plus className="w-4 h-4" /> Add Row
            </Button>
          </div>
          
          <div className="space-y-3">
            {gradingScale.map((scale, index) => (
              <div key={index} className="flex gap-3 items-start">
                <Input
                  type="number"
                  label={index === 0 ? "Min Marks (%)" : undefined}
                  value={scale.minPercentage}
                  onChange={(e) => handleScaleChange(index, 'minPercentage', Number(e.target.value))}
                  required
                  allowDecimals={true}
                />
                <Input
                  type="number"
                  label={index === 0 ? "Max Marks (%)" : undefined}
                  value={scale.maxPercentage}
                  onChange={(e) => handleScaleChange(index, 'maxPercentage', Number(e.target.value))}
                  required
                  allowDecimals={true}
                />
                <Input
                  type="number"
                  label={index === 0 ? "Grade Point" : undefined}
                  value={scale.gradePoint}
                  onChange={(e) => handleScaleChange(index, 'gradePoint', Number(e.target.value))}
                  required
                  step="0.01"
                  allowDecimals={true}
                />
                <div className={`${index === 0 ? 'mt-7' : 'mt-1'}`}>
                  <button 
                    type="button" 
                    onClick={() => removeScaleRow(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t">
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            {loading ? 'Saving...' : 'Save University'}
          </Button>
        </div>
      </form>
    </div>
  );
}
