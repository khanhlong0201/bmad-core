import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Home from './pages/Home';
import ContentPage from './pages/ContentPage';

const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          {/* Guides */}
          <Route path="intro" element={<ContentPage docId="intro" />} />
          <Route path="quick-start" element={<ContentPage docId="quick-start" />} />
          <Route path="structure" element={<ContentPage docId="structure" />} />

          {/* Roles */}
          <Route path="role/ba" element={<ContentPage docId="ba-guide" />} />
          <Route path="role/solo" element={<ContentPage docId="solo-guide" />} />
          <Route path="role/team" element={<ContentPage docId="team-guide" />} />

          {/* Reference */}
          <Route path="commands" element={<ContentPage docId="commands" />} />
          <Route path="anatomy" element={<ContentPage docId="anatomy" />} />
          <Route path="ecosystem" element={<ContentPage docId="ecosystem" />} />
          <Route path="features" element={<ContentPage docId="features" />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
