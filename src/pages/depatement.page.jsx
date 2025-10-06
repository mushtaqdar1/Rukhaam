import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/navbar.component';
import { leaders } from '../data/data'; // Ensure this path is correct

// --- Utility Functions ---
const cn = (...classes) => classes.filter(Boolean).join(' ');

const getBranchCode = (departmentName) => {
  const normalizedName = departmentName.toLowerCase();

  if (normalizedName.includes('computer science') || normalizedName.includes('cse')) return 'cse';
  if (normalizedName.includes('artificial intelligence') || normalizedName.includes('ai')) return 'ai';
  if (normalizedName.includes('information and technology') || normalizedName.includes('it')) return 'it';
  if (normalizedName.includes('electronics & communication') || normalizedName.includes('ece')) return 'ece';
  if (normalizedName.includes('mechanical')) return 'mech';
  if (normalizedName.includes('civil')) return 'civil';

  return null;
};

// --- Sub-Components ---
const LeaderCard = ({ leader }) => (
  <div className="w-full bg-card border border-border rounded-xl shadow-md overflow-hidden">
    <div className="h-56">
      <img
        className="w-full h-full object-cover"
        src={leader.imgSrc}
        alt={`Portrait of ${leader.name}`}
        draggable="false"
      />
    </div>
    <div className="p-4 text-left">
      <h3 className="text-lg font-bold text-foreground">{leader.name}</h3>
      <p className="text-sm text-foreground/80">{leader.bio}</p>
      {leader.quote && (
        <blockquote className="mt-2 italic text-foreground/70">
          “{leader.quote}”
        </blockquote>
      )}
    </div>
  </div>
);

const AboutUsContent = ({ departmentName }) => (
  <div className="p-8 space-y-4">
    <h3 className="text-2xl font-semibold text-foreground">
      About the {departmentName} Department
    </h3>
    <p className="text-foreground/80">
      The Department of {departmentName} was started in the year 2007, offering
      four-year undergraduate courses. Undergraduate students are imparted
      knowledge in a multitude of specialties, including: Computer Architecture,
      Networks, Operating Systems, Data Structures and Algorithms, Theory of
      Computation, Compiler Design, Graphics, Artificial Intelligence, Database
      Management Systems, Data Mining, Software Engineering, and Human Computer
      Interaction.
    </p>
    <p className="text-foreground/80">
      The department embodies the Institute's tradition of excellence as a
      world-class leader in computer science and engineering education and
      research. In the current ever-evolving industrial scenario, contents
      delivered to the students are regularly updated by the faculty members who
      are engaged in path-breaking research and innovations.
    </p>
  </div>
);

const HODContent = ({ departmentName }) => {
  const branchCode = getBranchCode(departmentName);
  const hod = leaders.find((leader) => leader.H_O_D === branchCode);

  return (
    <div className="p-8 space-y-4">
      <h3 className="text-2xl font-semibold text-foreground">
        Head of Department - {departmentName}
      </h3>

      {hod ? (
        <div className="max-w-xs mx-auto md:max-w-sm">
          <LeaderCard leader={hod} />
        </div>
      ) : (
        <p className="text-foreground/70">
          No Head of Department assigned for this department.
        </p>
      )}
    </div>
  );
};

const FacultyContent = ({ departmentName }) => {
  const branchCode = getBranchCode(departmentName);
  const filteredLeaders = leaders.filter(
    (leader) => Array.isArray(leader.branch) && leader.branch.includes(branchCode)
  );

  return (
    <div className="p-8 space-y-6">
      <h3 className="text-2xl font-semibold text-foreground">
        Faculty Members of {departmentName}
      </h3>

      {filteredLeaders.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredLeaders.map((leader) => (
            <LeaderCard key={leader.id} leader={leader} />
          ))}
        </div>
      ) : (
        <p className="text-foreground/70">
          No faculty members found for this department.
        </p>
      )}
    </div>
  );
};

// --- Tab Configuration ---
const TABS = {
  'About Us': AboutUsContent,
  HOD: HODContent,
  Faculty: FacultyContent,
};

// --- Main Component ---
export const BranchSectionPage = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('About Us');

  const departmentName =
    location.state?.departmentName || 'Engineering Department';

  const ActiveContent = TABS[activeTab];

  return (
    <div className="min-h-screen pt-20 bg-background">
      <Navbar />

      <div className="container py-10">
        <h1 className="text-4xl font-bold text-primary mb-10 text-center">
          {departmentName}
        </h1>

        {/* Tabs */}
        <div className="flex justify-center border-b border-border mb-8 bg-card/90 backdrop-blur-sm z-30">
          {Object.keys(TABS).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-6 py-3 text-lg font-medium transition-colors duration-200',
                activeTab === tab
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-foreground/60 hover:text-foreground'
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-card rounded-xl shadow-lg border border-border">
          <ActiveContent departmentName={departmentName} />
        </div>
      </div>
    </div>
  );
};
