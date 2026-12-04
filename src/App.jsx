import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomeView from './components/views/HomeView';
import PrayerView from './components/views/PrayerView';
import ConsiderationsView from './components/views/ConsiderationsView';
import GozosView from './components/views/GozosView';
import VillancicosView from './components/views/VillancicosView';
import GroupLobby from './components/views/GroupLobby';
import ScrollToTop from './components/layout/ScrollToTop';
import { NovenaProvider } from './context/NovenaContext';
import { EditionProvider } from './context/EditionContext';

function App() {
  return (
    <EditionProvider>
      <NovenaProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomeView />} />
            <Route path="lobby" element={<GroupLobby />} />
            <Route
              path="todos-dias"
              element={<PrayerView key="todosDias" oracion="todosDias" nextLink="/consideraciones" nextText="Ir a las Consideraciones" borderColor="border-red-200" />}
            />
            <Route path="consideraciones" element={<ConsiderationsView />} />
            <Route
              path="virgen"
              element={<PrayerView key="virgen" oracion="virgen" nextLink="/san-jose" nextText="Ir a la Oración a San José" borderColor="border-blue-200" />}
            />
            <Route
              path="san-jose"
              element={<PrayerView key="sanJose" oracion="sanJose" nextLink="/gozos" nextText="Ir a los Gozos" borderColor="border-yellow-200" />}
            />
            <Route path="gozos" element={<GozosView />} />
            <Route
              path="nino"
              element={<PrayerView key="nino" oracion="nino" nextLink="/villancicos" nextText="Cantar Villancicos" borderColor="border-green-200" />}
            />
            <Route path="villancicos" element={<VillancicosView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </NovenaProvider>
    </EditionProvider>
  );
}

export default App;
