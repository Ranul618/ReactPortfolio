import React, { useState } from 'react';
import { CreditCard as Edit2, Plus, Trash2, Save, X } from 'lucide-react';
import { Skill } from '../types/portfolio';

interface SkillsProps {
  skills: Skill[];
  isAdminMode: boolean;
  onUpdate: (skills: Skill[]) => void;
}

export function Skills({ skills, isAdminMode, onUpdate }: SkillsProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editSkills, setEditSkills] = useState(skills);

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: '',
      category: 'Frontend',
      proficiency: 50,
    };
    setEditSkills([...editSkills, newSkill]);
  };

  const updateSkill = (id: string, updates: Partial<Skill>) => {
    setEditSkills(editSkills.map(skill => 
      skill.id === id ? { ...skill, ...updates } : skill
    ));
  };

  const deleteSkill = (id: string) => {
    setEditSkills(editSkills.filter(skill => skill.id !== id));
  };

  const handleSave = () => {
    onUpdate(editSkills);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditSkills(skills);
    setIsEditing(false);
  };

  const categories = [...new Set(skills.map(skill => skill.category))];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Skills & Expertise</h2>
          {isAdminMode && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit Skills
            </button>
          )}
        </div>

        {isEditing ? (
          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Edit Skills</h3>
              <div className="flex gap-2">
                <button
                  onClick={addSkill}
                  className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Skill
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>

            <div className="grid gap-4">
              {editSkills.map((skill) => (
                <div key={skill.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-white rounded-lg border">
                  <input
                    type="text"
                    placeholder="Skill name"
                    value={skill.name}
                    onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    value={skill.category}
                    onChange={(e) => updateSkill(skill.id, { category: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Tools">Tools</option>
                    <option value="Design">Design</option>
                  </select>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={skill.proficiency}
                    onChange={(e) => updateSkill(skill.id, { proficiency: parseInt(e.target.value) })}
                    className="self-center"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{skill.proficiency}%</span>
                    <button
                      onClick={() => deleteSkill(skill.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid gap-12">
            {categories.map((category) => (
              <div key={category}>
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">{category}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {skills
                    .filter(skill => skill.category === category)
                    .map((skill) => (
                      <div
                        key={skill.id}
                        className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <h4 className="font-semibold text-gray-900">{skill.name}</h4>
                          <span className="text-sm font-medium text-blue-600">{skill.proficiency}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${skill.proficiency}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}