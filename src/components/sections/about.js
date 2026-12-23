import React, { useEffect, useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';
import { useTranslations } from '@i18n';
import SectionGlow from '@components/ui/sectionGlow';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(140px, 200px));
    grid-gap: 0 10px;
    padding: 0;
    margin: 20px 0 0 0;
    overflow: hidden;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 10px;
      padding-left: 20px;
      font-family: var(--font-mono);
      font-size: var(--fz-xs);

      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--green);
        font-size: var(--fz-sm);
        line-height: 12px;
      }
    }
  }
`;
const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: 70%;
  }

  .wrapper {
    ${({ theme }) => theme.mixins.boxShadow};
    display: block;
    position: relative;
    width: 100%;
    border-radius: var(--border-radius);

    &:hover,
    &:focus {
      outline: 0;

      &:after {
        top: 15px;
        left: 15px;
      }

      .img {
        filter: none;
      }
    }

    .img {
      position: relative;
      border-radius: var(--border-radius);
      filter: grayscale(100%) contrast(1);
      transition: var(--transition);
    }

    &:before,
    &:after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    &:before {
      top: 0;
      left: 0;
      background-color: transparent;
    }

    &:after {
      border: 2px solid var(--green);
      top: 20px;
      left: 20px;
      z-index: -1;
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { about } = useTranslations();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const skills = [
    'Claude Code',
    'Agentic AI & evals',
    'JavaScript (ES6+)',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'PHP / Laravel',
    'SQL (MySQL, PL/SQL)',
    'Supabase / Firebase',
    'HubSpot',
    'n8n',
  ];

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <SectionGlow position="top" align="right" />
      <h2 className="numbered-heading">{about.heading}</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>{about.intro}</p>
            <p>
              {about.aiA}
              <strong>{about.aiStrong}</strong>
              {about.aiB}
              <a href="https://www.claude.com/product/claude-code" target="_blank">{about.aiLinkClaude}</a>
              {about.aiC}
              <a href="https://github.com/lulasp/HomeBaseApp" target="_blank">{about.aiLinkHome}</a>
              {about.aiD}
              <a href="https://n8n.io/" target="_blank">{about.aiLinkN8n}</a>
              {about.aiE}
            </p>
            <p>
              {about.hermesA}
              <a href="https://github.com/NousResearch/hermes-agent" target="_blank">{about.hermesLink}</a>
              {about.hermesB}
              <a href="https://github.com/lulasp/HomeBaseApp" target="_blank">{about.hermesLinkHome}</a>
              {about.hermesC}
            </p>
            <p>
              {about.vismaA}
              <a href="https://www.visma.com/" target="_blank">{about.vismaLink}</a>
              {about.vismaB}
            </p>
            <p>
              {about.pastA}
              <a href="https://youlead.pt/" target="_blank">{about.pastLinkYouLead}</a>
              {about.pastB}
              <a href="https://www.technologycatalogue.com/" target="_blank">{about.pastLinkTC}</a>
              {about.pastC}
              <a href="https://www.glintt.com/" target="_blank">{about.pastLinkGlintt}</a>
              {about.pastD}
              <a href="https://www.ismai.pt/pt" target="_blank">{about.pastLinkIsmai}</a>
              {about.pastE}
            </p>
            <p>{about.skillsIntro}</p>
          </div>

          <ul className="skills-list">
            {skills && skills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <StaticImage
              className="img"
              src="../../images/me.jpg"
              width={600}
              aspectRatio={1}
              transformOptions={{ cropFocus: 'attention' }}
              quality={95}
              formats={['AUTO', 'WEBP', 'AVIF']}
              alt="Headshot"
            />
          </div>
        </StyledPic>
      </div>
    </StyledAboutSection>
  );
};

export default About;
