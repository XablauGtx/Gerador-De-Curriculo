import React from 'react';

/**
 * CURRÍCULO PROFISSIONAL - LEONARDO BARBOSA
 * Versão: 3.0 (Ajuste de Escala para Impressão A4)
 * Layout: CSS Interno Garantido (Independente de Tailwind)
 * Foco: Evitar cortes no PDF e garantir ajuste em 1 página.
 */

const App = () => {
  const data = {
    name: "LEONARDO BARBOSA",
    location: "Rua Prof. Newton Stadler de Souza, Curitiba – PR",
    phone: "(41) 9 9971-2843",
    email: "leo2710barbosa@gmail.com",
    summary: "Profissional com perfil multidisciplinar, atuando no suporte técnico de TI e rotinas administrativas. Especialista em manutenção preventiva e corretiva de hardware, configuração de sistemas e criação de mídias digitais. Experiência comprovada em faturamento, atendimento ao cliente e controle de inventário, focado na resolução ágil de problemas tecnológicos.",
    experience: [
      {
        company: "Instituição Adventista Sul Brasileira de Educação",
        role: "Aprendiz em Ocupação Administrativa / Suporte de TI",
        period: "Fevereiro de 2025 – Presente",
        highlights: [
          "Suporte Técnico e Mídia: Auxílio à equipe de TI na gestão de mídias institucionais e manutenção dos sistemas do colégio.",
          "Manutenção de Hardware: Responsável pela manutenção física (limpeza), conservação e organização de equipamentos.",
          "Sistemas e Formatação: Execução de processos de formatação, instalação de softwares e configuração de sistemas operacionais.",
          "Apoio Operacional: Suporte técnico em equipamentos de informática, periféricos e auxílio em todos os ativos de TI da unidade."
        ]
      },
      {
        company: "Novo Tempo Store",
        role: "Auxiliar de Vendas (Temporada)",
        period: "Outubro de 2024 – Fevereiro de 2025",
        highlights: [
          "Gestão de Faturamento: Operação de caixa e controle de transações financeiras.",
          "Atendimento ao Cliente: Suporte especializado focado na resolução de dúvidas.",
          "Inventário: Gestão de estoque e monitoramento de entradas e saídas."
        ]
      },
      {
        company: "G&L Informática",
        role: "Técnico de Suporte / Designer Gráfico",
        period: "Janeiro de 2024 – Outubro de 2024",
        highlights: [
          "Manutenção Técnica: Diagnóstico e reparo de hardware e suporte em softwares.",
          "Design e Edição: Criação de identidades visuais, fotografia e edição de fotos e vídeos."
        ]
      }
    ],
    education: [
      {
        institution: "Colégio Estadual Profª Dirce Celestino do Amaral",
        degree: "Ensino Médio Completo",
        year: "2020 – 2023"
      },
      {
        institution: "Data CIC",
        degree: "Informática Básica e Avançada",
        year: "Concluído em 2022",
        details: "Windows, Pacote Office, Internet e Digitação Ágil."
      }
    ],
    expertise: [
      "Manutenção e Formatação de PCs",
      "Suporte Técnico (Nível 1 e 2)",
      "Design Gráfico e Edição de Vídeo",
      "Operação de Sistemas",
      "Resolução de Problemas"
    ],
    skills: [
      { name: "Edição de Imagem/Vídeo", level: "85%" },
      { name: "Suporte de TI / Hardware", level: "90%" },
      { name: "Pacote Office", level: "70%" },
      { name: "Aprendizagem Rápida", level: "100%" }
    ],
    languages: [
      { lang: "Português", level: "Nativo" },
      { lang: "Inglês", level: "Básico" }
    ]
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="main-wrapper">
      <style>{`
        /* RESET E BASE */
        * { margin: 0; padding: 0; box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        
        .main-wrapper {
          background-color: #f1f5f9;
          min-height: 100vh;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        /* BOTÃO SALVAR */
        .btn-download {
          background-color: #0f172a;
          color: white;
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          font-weight: 800;
          font-size: 14px;
          cursor: pointer;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          transition: 0.2s;
        }
        .btn-download:hover { background-color: #334155; transform: scale(1.02); }

        /* FOLHA A4 */
        .resume-page {
          background-color: white;
          width: 210mm;
          height: 297mm; /* Altura Fixa A4 */
          display: flex;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          overflow: hidden;
          position: relative;
        }

        /* SIDEBAR (35%) */
        .sidebar {
          width: 35%;
          background-color: #0f172a;
          color: white;
          padding: 30px 25px;
          display: flex;
          flex-direction: column;
        }

        .header-name h1 { font-size: 24px; font-weight: 900; line-height: 1.1; margin-bottom: 5px; }
        .header-name .sub { color: #38bdf8; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; }

        .side-block { margin-top: 30px; }
        .side-heading {
          font-size: 11px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #64748b;
          border-bottom: 1px solid #1e293b;
          padding-bottom: 5px;
          margin-bottom: 15px;
        }

        .side-text { font-size: 12px; color: #cbd5e1; line-height: 1.5; }
        .side-text p { margin-bottom: 8px; }

        .expertise-li { list-style: none; }
        .expertise-li li { font-size: 12px; color: #cbd5e1; margin-bottom: 8px; display: flex; align-items: center; gap: 8px; }
        .blue-bullet { width: 5px; height: 5px; background-color: #38bdf8; border-radius: 50%; flex-shrink: 0; }

        .skill-group { margin-bottom: 12px; }
        .skill-info { font-size: 10px; font-weight: bold; color: #94a3b8; margin-bottom: 4px; display: block; }
        .skill-track { width: 100%; height: 5px; background: #1e293b; border-radius: 3px; }
        .skill-fill { height: 100%; background: #38bdf8; border-radius: 3px; }

        /* MAIN (65%) */
        .main-content {
          width: 65%;
          padding: 40px 35px;
          display: flex;
          flex-direction: column;
        }

        .section-box { margin-bottom: 25px; }
        .section-title {
          font-size: 15px;
          font-weight: 900;
          color: #0f172a;
          text-transform: uppercase;
          border-left: 4px solid #0f172a;
          padding-left: 12px;
          margin-bottom: 15px;
        }

        .summary-content { font-size: 13px; color: #475569; line-height: 1.5; text-align: justify; }

        .job-item { margin-bottom: 20px; }
        .job-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
        .job-company { font-size: 14px; font-weight: 800; color: #1e293b; text-transform: uppercase; }
        .job-period { font-size: 9px; font-weight: 800; color: #64748b; border: 1px solid #e2e8f0; padding: 1px 6px; border-radius: 4px; }
        .job-title { font-size: 11px; font-weight: 700; color: #0369a1; text-transform: uppercase; margin-bottom: 8px; display: block; }
        
        .job-highlights { list-style: none; }
        .job-highlights li { font-size: 12px; color: #475569; margin-bottom: 4px; position: relative; padding-left: 15px; line-height: 1.4; }
        .job-highlights li::before { content: "•"; color: #38bdf8; position: absolute; left: 0; font-weight: bold; }

        .edu-item { margin-bottom: 12px; border-left: 2px solid #f1f5f9; padding-left: 15px; }
        .edu-item h3 { font-size: 13px; color: #1e293b; font-weight: 800; }
        .edu-item p { font-size: 11px; color: #64748b; }

        .footer-tag { margin-top: auto; padding-top: 15px; border-top: 1px solid #f1f5f9; text-align: center; font-size: 9px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }

        /* IMPRESSÃO */
        @media print {
          @page { size: A4; margin: 0; }
          body { margin: 0; padding: 0; }
          .main-wrapper { padding: 0 !important; background: white !important; }
          .btn-download { display: none !important; }
          .resume-page { box-shadow: none !important; width: 210mm !important; height: 297mm !important; margin: 0 !important; border: none !important; }
          .sidebar { background-color: #0f172a !important; color: white !important; }
          .skill-fill { background-color: #38bdf8 !important; }
        }
      `}</style>

      <button className="btn-download" onClick={handlePrint}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        SALVAR CURRÍCULO (PDF)
      </button>

      <div className="resume-page">
        {/* Lado Esquerdo */}
        <div className="sidebar">
          <div className="header-name">
            <h1>{data.name}</h1>
            <p className="sub">Suporte de TI & Design</p>
          </div>

          <div className="side-block">
            <h2 className="side-heading">Contatos</h2>
            <div className="side-text">
              <p>📍 {data.location}</p>
              <p>📱 {data.phone}</p>
              <p>✉️ {data.email}</p>
            </div>
          </div>

          <div className="side-block">
            <h2 className="side-heading">Expertise</h2>
            <ul className="expertise-li">
              {data.expertise.map((item, i) => (
                <li key={i}><span className="blue-bullet"></span>{item}</li>
              ))}
            </ul>
          </div>

          <div className="side-block">
            <h2 className="side-heading">Skills Técnicas</h2>
            {data.skills.map((s, i) => (
              <div className="skill-group" key={i}>
                <span className="skill-info">{s.name} ({s.level})</span>
                <div className="skill-track">
                  <div className="skill-fill" style={{ width: s.level }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="side-block" style={{marginTop: 'auto'}}>
            <h2 className="side-heading">Idiomas</h2>
            <div className="side-text">
              {data.languages.map((l, i) => (
                <p key={i}><strong>{l.lang}:</strong> {l.level}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Lado Direito */}
        <div className="main-content">
          <section className="section-box">
            <h2 className="section-title">Perfil Profissional</h2>
            <p className="summary-content">{data.summary}</p>
          </section>

          <section className="section-box">
            <h2 className="section-title">Experiência Profissional</h2>
            {data.experience.map((exp, i) => (
              <div className="job-item" key={i}>
                <div className="job-head">
                  <h3 className="job-company">{exp.company}</h3>
                  <span className="job-period">{exp.period}</span>
                </div>
                <span className="job-title">{exp.role}</span>
                <ul className="job-highlights">
                  {exp.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="section-box">
            <h2 className="section-title">Formação Acadêmica</h2>
            {data.education.map((edu, i) => (
              <div className="edu-item" key={i}>
                <h3>{edu.institution}</h3>
                <p>{edu.degree} — {edu.year}</p>
                {edu.details && <p style={{fontSize: '10px', color: '#94a3b8', fontStyle: 'italic'}}>{edu.details}</p>}
              </div>
            ))}
          </section>

          <div className="footer-tag">
             Leonardo Barbosa • Atualizado em 2026
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;