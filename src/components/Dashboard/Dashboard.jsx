import React, { useState } from "react";
import { Layout, Card, Menu } from "antd";
import CandidateList from "./CandidateList";
import NotificationsCard from "./NotificationCard";
import { useNotification } from "../../contexts/NotificationContext";
import CandidateNotes from "../Candidate/CandidateNotes";

// Import CandidateNotes if not already

const { Content, Header } = Layout;

const Dashboard = () => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const { notifications } = useNotification();

  const handleNavClick = (key) => {
    const section = document.getElementById(key);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Layout className="min-h-screen">
      {/* Navigation Bar */}
      <Header className="bg-white shadow-md">
        <Menu
          mode="horizontal"
          onClick={(e) => handleNavClick(e.key)}
          items={[
            { key: "candidates", label: "Candidates" },
            { key: "notes", label: "Candidate Notes" },
            { key: "notifications", label: "Notifications" },
          ]}
        />
      </Header>

      <Content className="p-6 bg-gray-50 space-y-6">
        {/* Candidates */}
        <Card id="candidates" title="Candidates" className="shadow-md mt-3">
          <CandidateList onSelectCandidate={setSelectedCandidate} />
        </Card>

        {/* Candidate Notes */}
        <Card id="notes" title="Candidate Notes" className="shadow-md mt-3">
          {selectedCandidate ? (
            <CandidateNotes candidate={selectedCandidate} />
          ) : (
            <div className="text-center text-gray-500 py-8">
              Select a candidate to view notes
            </div>
          )}
        </Card>

        {/* Notifications */}
        <div id="notifications ">
          <NotificationsCard notifications={notifications} />
        </div>
      </Content>
    </Layout>
  );
};

export default Dashboard;
