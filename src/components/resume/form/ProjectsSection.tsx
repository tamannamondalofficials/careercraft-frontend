import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { ResumeFormData, Project } from '@/types/resume.types';
import { Plus, Trash2, ChevronDown, ChevronUp, FolderGit2 } from 'lucide-react';

export const defaultProject: Project = {
  title: '',
  subtitle: '',
  technologies: '',
  description: '',
  link: '',
  display_order: 0,
};

interface ProjectsSectionProps {
  formData: ResumeFormData;
  setFormData: React.Dispatch<React.SetStateAction<ResumeFormData>>;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ formData, setFormData }) => {
  const [expandedIndices, setExpandedIndices] = useState<Record<number, boolean>>({ 0: true });
  const projects = formData.projects || [];

  const handleProjectChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const nextProjects = [...(prev.projects || [])];
      nextProjects[index] = {
        ...nextProjects[index],
        [name]: value,
      };
      return { ...prev, projects: nextProjects };
    });
  };

  const addProject = () => {
    const nextIndex = projects.length;
    setFormData(prev => ({
      ...prev,
      projects: [...(prev.projects || []), { ...defaultProject, display_order: nextIndex }],
    }));
    setExpandedIndices(prev => ({ ...prev, [nextIndex]: true }));
  };

  const removeProject = (index: number) => {
    setFormData(prev => ({
      ...prev,
      projects: (prev.projects || []).filter((_, i) => i !== index),
    }));
  };

  const toggleExpand = (index: number) => {
    setExpandedIndices(prev => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4 animate-fadeIn text-left">
      <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-base md:text-lg font-semibold text-gray-900">
            Projects
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Showcase notable personal, academic, or open-source projects.
          </p>
        </div>
        <button
          type="button"
          onClick={addProject}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold transition-colors cursor-pointer"
        >
          <Plus size={14} />
          <span>Add Project</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-8 px-4 border border-dashed border-gray-200 rounded-xl bg-gray-50/50">
          <FolderGit2 size={28} className="mx-auto text-gray-400 mb-2" />
          <p className="text-sm font-medium text-gray-700">No projects added yet</p>
          <p className="text-xs text-gray-500 mt-1 mb-3">
            Add projects to highlight your hands-on technical or creative work.
          </p>
          <button
            type="button"
            onClick={addProject}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Plus size={14} />
            <span>Add First Project</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {projects.map((proj, index) => {
            const isExpanded = expandedIndices[index] ?? false;
            return (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50/40"
              >
                <div
                  onClick={() => toggleExpand(index)}
                  className="flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100/80 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FolderGit2 size={15} className="text-indigo-600 shrink-0" />
                    <span className="text-sm font-semibold text-gray-900 truncate">
                      {proj.title?.trim() || `Project #${index + 1}`}
                    </span>
                    {proj.technologies?.trim() && (
                      <span className="text-xs text-gray-500 truncate hidden sm:inline">
                        • {proj.technologies}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeProject(index);
                      }}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Remove project"
                    >
                      <Trash2 size={14} />
                    </button>
                    {isExpanded ? (
                      <ChevronUp size={16} className="text-gray-500" />
                    ) : (
                      <ChevronDown size={16} className="text-gray-500" />
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-4 bg-white border-t border-gray-200 flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Project Title *"
                        name="title"
                        value={proj.title}
                        onChange={(e) => handleProjectChange(index, e)}
                        placeholder="e.g. CareerCraft Resume Builder"
                      />
                      <Input
                        label="Subtitle / Role"
                        name="subtitle"
                        value={proj.subtitle || ''}
                        onChange={(e) => handleProjectChange(index, e)}
                        placeholder="e.g. Full-Stack Developer"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Technologies Used"
                        name="technologies"
                        value={proj.technologies || ''}
                        onChange={(e) => handleProjectChange(index, e)}
                        placeholder="e.g. Next.js, TypeScript, Tailwind CSS"
                      />
                      <Input
                        label="Project Link / GitHub URL"
                        name="link"
                        value={proj.link || ''}
                        onChange={(e) => handleProjectChange(index, e)}
                        placeholder="e.g. https://github.com/username/project"
                      />
                    </div>

                    <Textarea
                      label="Description & Key Outcomes"
                      name="description"
                      value={proj.description}
                      onChange={(e) => handleProjectChange(index, e)}
                      placeholder="Describe what you built, the problem it solved, and measurable impact..."
                      rows={3}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
