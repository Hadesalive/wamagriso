import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';


interface ContentContextType {
  // Home page sections
  heroContent: any;
  statsContent: any;
  newsEventsContent: any;
  facultyContent: any;
  testimonialsContent: any;
  programsContent: any;
  achievementsContent: any;
  contactContent: any;
  
  // About page sections
  storyContent: any;
  missionVisionContent: any;
  valuesContent: any;
  
  // Academics page sections
  academicsProgramsContent: any;
  
  // Portals page sections
  parentPortalContent: any;
  studentPortalContent: any;
  
  // Loading states
  loading: boolean;
  error: string | null;
  
  // Refresh function
  refreshContent: () => Promise<void>;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};

interface ContentProviderProps {
  children: ReactNode;
}

export const ContentProvider: React.FC<ContentProviderProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Content state
  const [heroContent, setHeroContent] = useState(null);
  const [statsContent, setStatsContent] = useState(null);
  const [newsEventsContent, setNewsEventsContent] = useState(null);
  const [facultyContent, setFacultyContent] = useState(null);
  const [testimonialsContent, setTestimonialsContent] = useState(null);
  const [programsContent, setProgramsContent] = useState(null);
  const [achievementsContent, setAchievementsContent] = useState(null);
  const [contactContent, setContactContent] = useState(null);
  
  const [storyContent, setStoryContent] = useState(null);
  const [missionVisionContent, setMissionVisionContent] = useState(null);
  const [valuesContent, setValuesContent] = useState(null);
  
  const [academicsProgramsContent, setAcademicsProgramsContent] = useState(null);
  
  const [parentPortalContent, setParentPortalContent] = useState(null);
  const [studentPortalContent, setStudentPortalContent] = useState(null);

  const fetchAllContent = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('🔄 Using fallback content (CMS integration disabled)');

      // CMS INTEGRATION DISABLED - Will be re-enabled when client confirms
      // Use fallback data only for now
      
      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Set all content to null to trigger fallbacks in components
      setHeroContent(null);
      setStatsContent(null);
      setNewsEventsContent(null);
      setFacultyContent(null);
      setTestimonialsContent(null);
      setProgramsContent(null);
      setAchievementsContent(null);
      setContactContent(null);
      
      setStoryContent(null);
      setMissionVisionContent(null);
      setValuesContent(null);
      
      setAcademicsProgramsContent(null);
      
      setParentPortalContent(null);
      setStudentPortalContent(null);

      /* 
      // ORIGINAL CMS INTEGRATION CODE (COMMENTED OUT)
      console.log('🔄 Fetching content from CMS...');

      // Fetch sections in batches to avoid rate limiting
      const homeSections = await Promise.all([
        contentAPI.getSection('home', 'hero'),
        contentAPI.getSection('home', 'stats'),
        contentAPI.getSection('home', 'news-events'),
        contentAPI.getSection('home', 'faculty'),
        contentAPI.getSection('home', 'testimonials'),
        contentAPI.getSection('home', 'programs'),
        contentAPI.getSection('home', 'achievements'),
        contentAPI.getSection('home', 'contact')
      ]);

      const aboutSections = await Promise.all([
        contentAPI.getSection('about', 'story'),
        contentAPI.getSection('about', 'mission-vision'),
        contentAPI.getSection('about', 'values')
      ]);

      const otherSections = await Promise.all([
        contentAPI.getSection('academics', 'programs'),
        contentAPI.getSection('portals', 'parent-portal'),
        contentAPI.getSection('portals', 'student-portal')
      ]);

      const [
        hero, stats, newsEvents, faculty, testimonials, programs, achievements, contact
      ] = homeSections;

      const [
        story, missionVision, values
      ] = aboutSections;

      const [
        academicsPrograms, parentPortal, studentPortal
      ] = otherSections;

      console.log('📊 CMS Response:', {
        faculty: faculty?.section?.content,
        newsEvents: newsEvents?.section?.content,
        facultyRaw: faculty,
        newsEventsRaw: newsEvents
      });

      // Update state with fetched content
      setHeroContent(hero?.section?.content || null);
      setStatsContent(stats?.section?.content || null);
      setNewsEventsContent(newsEvents?.section?.content || null);
      setFacultyContent(faculty?.section?.content || null);
      setTestimonialsContent(testimonials?.section?.content || null);
      setProgramsContent(programs?.section?.content || null);
      setAchievementsContent(achievements?.section?.content || null);
      setContactContent(contact?.section?.content || null);
      
      setStoryContent(story?.section?.content || null);
      setMissionVisionContent(missionVision?.section?.content || null);
      setValuesContent(values?.section?.content || null);
      
      setAcademicsProgramsContent(academicsPrograms?.section?.content || null);
      
      setParentPortalContent(parentPortal?.section?.content || null);
      setStudentPortalContent(studentPortal?.section?.content || null);
      */

    } catch (err) {
      console.error('Error in fallback mode:', err);
      setError('Fallback mode error');
    } finally {
      setLoading(false);
    }
  };

  const refreshContent = async () => {
    await fetchAllContent();
  };

  useEffect(() => {
    fetchAllContent();
  }, []);

  const value: ContentContextType = {
    heroContent,
    statsContent,
    newsEventsContent,
    facultyContent,
    testimonialsContent,
    programsContent,
    achievementsContent,
    contactContent,
    storyContent,
    missionVisionContent,
    valuesContent,
    academicsProgramsContent,
    parentPortalContent,
    studentPortalContent,
    loading,
    error,
    refreshContent,
  };

  return (
    <ContentContext.Provider value={value}>
      {children}
    </ContentContext.Provider>
  );
};
