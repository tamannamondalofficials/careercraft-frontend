import React from 'react';
import { TemplateProps, formatDate } from './types';

export const CreativeTemplate: React.FC<TemplateProps> = ({
  onSelectSection,
  hasName,
  nameVal,
  titleVal,
  emailVal,
  phoneVal,
  locationVal,
  githubVal,
  linkedinVal,
  summaryVal,
  expList,
  eduList,
  projList,
  skillsList,
}) => {
  return (
    <div className="flex flex-col flex-1 font-sans bg-white text-gray-900">
      {/* Bold Teal Banner Header */}
      <header
        onClick={() => onSelectSection?.('personal')}
        className="bg-teal-700 text-white px-10 py-8 cursor-pointer hover:bg-teal-800/95 transition-colors text-left"
      >
        <h1 className={`text-3xl font-extrabold tracking-tight ${hasName ? 'text-white' : 'text-teal-200'}`}>
          {nameVal}
        </h1>
        <p className="text-sm font-medium text-teal-100 mt-1">{titleVal}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-teal-50 mt-3">
          <span>{emailVal}</span>
          <span>• {phoneVal}</span>
          <span>• {locationVal}</span>
          {linkedinVal && <span>• {linkedinVal}</span>}
          {githubVal && <span>• {githubVal}</span>}
        </div>
      </header>

      {/* Two-Column Body */}
      <div className="flex-1 grid grid-cols-12 gap-6 px-10 py-7">
        {/* Main Column (Left 8 cols) */}
        <div className="col-span-8 flex flex-col gap-5">
          {/* Summary */}
          <section
            onClick={() => onSelectSection?.('summary')}
            className="rounded-lg p-2 -m-2 hover:bg-teal-50/40 transition-colors cursor-pointer text-left"
          >
            <h3 className="text-xs font-bold text-teal-700 uppercase tracking-widest border-b-2 border-teal-600/30 pb-1 mb-2">
              Profile
            </h3>
            <p className="text-xs leading-relaxed text-gray-700">{summaryVal}</p>
          </section>

          {/* Experience */}
          <section
            onClick={() => onSelectSection?.('experience')}
            className="rounded-lg p-2 -m-2 hover:bg-teal-50/40 transition-colors cursor-pointer text-left"
          >
            <h3 className="text-xs font-bold text-teal-700 uppercase tracking-widest border-b-2 border-teal-600/30 pb-1 mb-2.5">
              Experience
            </h3>
            <div className="flex flex-col gap-3.5">
              {expList.map((exp, idx) => (
                <div key={idx} className="text-left">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xs font-bold text-gray-900">{exp.job_title}</h4>
                    <span className="text-[11px] text-teal-700 font-semibold">
                      {exp.start_date ? formatDate(exp.start_date) : 'Start'} –{' '}
                      {exp.currently_working ? 'Present' : exp.end_date ? formatDate(exp.end_date) : 'End'}
                    </span>
                  </div>
                  <div className="text-[11px] font-medium text-gray-600 mb-1">
                    {exp.company_name}
                    {exp.company_location ? ` • ${exp.company_location}` : ''}
                  </div>
                  {exp.description && (
                    <div className="text-[11px] text-gray-700 space-y-0.5 leading-relaxed">
                      {exp.description.split('\n').filter(Boolean).map((line: string, i: number) => (
                        <p key={i}>{line.startsWith('•') || line.startsWith('-') ? line : `• ${line}`}</p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          {projList.length > 0 && (
            <section
              onClick={() => onSelectSection?.('projects')}
              className="rounded-lg p-2 -m-2 hover:bg-teal-50/40 transition-colors cursor-pointer text-left"
            >
              <h3 className="text-xs font-bold text-teal-700 uppercase tracking-widest border-b-2 border-teal-600/30 pb-1 mb-2.5">
                Projects
              </h3>
              <div className="flex flex-col gap-2.5">
                {projList.map((proj, idx) => (
                  <div key={idx} className="text-left">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-gray-900">
                        {proj.title}
                        {proj.subtitle && <span className="font-medium text-teal-700 ml-1.5">| {proj.subtitle}</span>}
                      </span>
                      {proj.technologies && (
                        <span className="text-[10px] font-medium text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">
                          {proj.technologies}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-gray-700 mt-0.5 leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar Column (Right 4 cols) */}
        <div className="col-span-4 flex flex-col gap-5 bg-slate-50/80 p-4 rounded-xl border border-slate-100">
          {/* Skills */}
          <section
            onClick={() => onSelectSection?.('skills')}
            className="rounded-lg p-1.5 -m-1.5 hover:bg-teal-50/60 transition-colors cursor-pointer text-left"
          >
            <h3 className="text-xs font-bold text-teal-700 uppercase tracking-widest border-b border-teal-600/20 pb-1 mb-2">
              Skills
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {skillsList.map((skill, i) => (
                <span
                  key={i}
                  className="text-[11px] px-2 py-0.5 rounded-md bg-white text-gray-800 font-medium border border-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Education */}
          <section
            onClick={() => onSelectSection?.('education')}
            className="rounded-lg p-1.5 -m-1.5 hover:bg-teal-50/60 transition-colors cursor-pointer text-left"
          >
            <h3 className="text-xs font-bold text-teal-700 uppercase tracking-widest border-b border-teal-600/20 pb-1 mb-2">
              Education
            </h3>
            <div className="flex flex-col gap-2.5">
              {eduList.map((edu, idx) => (
                <div key={idx} className="text-left">
                  <div className="text-xs font-bold text-gray-900">{edu.degree}</div>
                  <div className="text-[11px] text-teal-700 font-medium">{edu.institution_name}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">
                    {edu.start_date ? formatDate(edu.start_date) : 'Start'} –{' '}
                    {edu.currently_studying ? 'Present' : edu.end_date ? formatDate(edu.end_date) : 'End'}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
