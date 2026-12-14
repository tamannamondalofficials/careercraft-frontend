"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ResumeFormData } from '@/types/resume.types';
import { 
  User, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  FolderGit2,
  ArrowRight, 
  ArrowLeft, 
  Download,
  CloudUpload,
  Loader2,
  Check,
  Eye
} from 'lucide-react';
import {
  PersonalInfoSection,
  SummarySection,
  ExperienceSection,
  EducationSection,
  SkillsSection,
  ProjectsSection,
  defaultExperience,
  defaultEducation,
  defaultProject
} from './form';

export { defaultExperience, defaultEducation, defaultProject };
export type TabKey = 'personal' | 'summary' | 'experience' | 'education' | 'projects' | 'skills';

interface ResumeFormProps {
  formData: ResumeFormData;
  setFormData: React.Dispatch<React.SetStateAction<ResumeFormData>>;
  activeTab?: TabKey;
  setActiveTab?: (tab: TabKey) => void;
  onSubmit?: () => void;
  isSubmitting?: boolean;
  onDownloadClick?: () => void;
  message?: { type: 'success' | 'error', text: string } | null;
}

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[] = [
  { key: 'personal', label: 'Personal', icon: User },
  { key: 'summary', label: 'Summary', icon: FileText },
  { key: 'experience', label: 'Experience', icon: Briefcase },
  { key: 'education', label: 'Education', icon: GraduationCap },
  { key: 'projects', label: 'Projects', icon: FolderGit2 },
  { key: 'skills', label: 'Skills', icon: Sparkles },
];

export const ResumeForm: React.FC<ResumeFormProps> = ({
  formData,
  setFormData,
  activeTab: controlledTab,
  setActiveTab: setControlledTab,
  onSubmit,
  isSubmitting = false,
  onDownloadClick,
  message
}) => {
  const [internalTab, setInternalTab] = useState<TabKey>('personal');
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = setControlledTab ?? setInternalTab;

  // Section completion status
  const isPersonalDone = Boolean(formData.full_name?.trim() && formData.email?.trim());
  const isSummaryDone = Boolean(formData.professional_summary?.trim());
  const isExperienceDone = (formData.experiences || []).some(e => e.company_name?.trim() || e.job_title?.trim());
  const isEducationDone = (formData.educations || []).some(e => e.institution_name?.trim() || e.degree?.trim());
  const isProjectsDone = (formData.projects || []).some(p => p.title?.trim() || p.description?.trim());
  
  const skillList = (formData.skills || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  const isSkillsDone = skillList.length > 0;

  const completedSections = [isPersonalDone, isSummaryDone, isExperienceDone, isEducationDone, isProjectsDone, isSkillsDone].filter(Boolean).length;

  const handleBasicChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const currentTabIndex = TABS.findIndex(t => t.key === activeTab);
  const goToNextTab = () => {
    if (currentTabIndex < TABS.length - 1) {
      setActiveTab(TABS[currentTabIndex + 1].key);
    }
  };

  const goToPrevTab = () => {
    if (currentTabIndex > 0) {
      setActiveTab(TABS[currentTabIndex - 1].key);
    }
  };

  return (
    <div className="flex flex-col gap-6 text-gray-900 w-full box-border">
      
      {/* Optional Feedback Alert */}
      {message && (
        <div className={`p-4 rounded-xl text-sm font-medium border flex items-center gap-2 ${
          message.type === 'success' 
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
            : 'bg-red-50 text-red-800 border-red-200'
        }`}>
          <span>{message.text}</span>
        </div>
      )}

      {/* Progress & Live Tracker */}
      <div className="bg-white border border-gray-200 rounded-2xl p-3.5 sm:p-4 shadow-xs flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
          <span>{completedSections} of 6 sections completed</span>
          <div className="flex items-center gap-2">
            <span className="text-indigo-600 font-bold">{Math.round((completedSections / 6) * 100)}%</span>
            <button
              type="button"
              onClick={() => {
                const elem = document.getElementById('mobile-preview-section');
                if (elem) elem.scrollIntoView({ behavior: 'smooth' });
              }}
              className="md:hidden text-[11px] font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md flex items-center gap-1 cursor-pointer"
              title="Jump to live preview at the bottom"
            >
              <Eye size={12} />
              <span>Preview ↓</span>
            </button>
          </div>
        </div>
        
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${(completedSections / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Tab Navigation Stepper */}
      <div className="flex items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 bg-gray-100/90 rounded-2xl border border-gray-200 overflow-x-auto hide-scrollbar touch-pan-x">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          
          let isDone = false;
          if (tab.key === 'personal') isDone = isPersonalDone;
          if (tab.key === 'summary') isDone = isSummaryDone;
          if (tab.key === 'experience') isDone = isExperienceDone;
          if (tab.key === 'education') isDone = isEducationDone;
          if (tab.key === 'skills') isDone = isSkillsDone;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 min-w-[76px] sm:min-w-[90px] py-1.5 sm:py-2 px-1.5 sm:px-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1 sm:gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                isActive 
                  ? 'bg-white text-indigo-700 shadow-xs font-semibold' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
              }`}
            >
              <Icon size={14} className={isActive ? 'text-indigo-600' : 'text-gray-400'} />
              <span>{tab.label}</span>
              {isDone && (
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[9px] sm:text-[10px] shrink-0 font-bold">
                  <Check size={9} strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Form Tab Content */}
      <div className="w-full">
        {activeTab === 'personal' && (
          <PersonalInfoSection formData={formData} onChange={handleBasicChange} />
        )}
        {activeTab === 'summary' && (
          <SummarySection 
            formData={formData} 
            onChange={handleBasicChange}
            onApplyTemplateSummary={(text) => setFormData(prev => ({ ...prev, professional_summary: text }))}
          />
        )}
        {activeTab === 'experience' && (
          <ExperienceSection formData={formData} setFormData={setFormData} />
        )}
        {activeTab === 'education' && (
          <EducationSection formData={formData} setFormData={setFormData} onChange={handleBasicChange} />
        )}
        {activeTab === 'projects' && (
          <ProjectsSection formData={formData} setFormData={setFormData} />
        )}
        {activeTab === 'skills' && (
          <SkillsSection formData={formData} setFormData={setFormData} />
        )}
      </div>

      {/* Stepper Navigation Footer Buttons */}
      <div className="flex flex-wrap items-center justify-between pt-3 pb-6 border-t border-gray-200 gap-2 sm:gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={goToPrevTab}
          disabled={currentTabIndex === 0}
          className="flex items-center gap-1 sm:gap-1.5 text-xs font-semibold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border-gray-300 disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Previous</span>
        </Button>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 ml-auto">
          {onSubmit && (
            <Button
              type="button"
              variant="outline"
              onClick={onSubmit}
              disabled={isSubmitting}
              className="flex items-center gap-1 sm:gap-1.5 text-xs font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border-emerald-300 bg-emerald-50/80 hover:bg-emerald-100 text-emerald-800 shadow-2xs cursor-pointer disabled:opacity-50 transition-all"
              title="Submit & Calculate ATS Score"
            >
              {isSubmitting ? (
                <Loader2 size={14} className="animate-spin text-emerald-700" />
              ) : (
                <CloudUpload size={14} className="text-emerald-700" />
              )}
              <span className="hidden sm:inline">{isSubmitting ? 'Saving...' : 'Submit & Score'}</span>
              <span className="sm:hidden">Score</span>
            </Button>
          )}

          {currentTabIndex < TABS.length - 1 ? (
            <Button
              type="button"
              variant="primary"
              onClick={goToNextTab}
              className="flex items-center gap-1 sm:gap-1.5 text-xs font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight size={14} />
            </Button>
          ) : (
            onDownloadClick && (
              <Button
                type="button"
                variant="primary"
                onClick={onDownloadClick}
                className="flex items-center gap-1 sm:gap-1.5 text-xs font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs cursor-pointer"
              >
                <Download size={14} />
                <span>Download PDF</span>
              </Button>
            )
          )}
        </div>
      </div>

    </div>
  );
};
