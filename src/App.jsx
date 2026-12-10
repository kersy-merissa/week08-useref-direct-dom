import RefCounter from './components/RefCounter.jsx';
import SearchFocus from './components/SearchFocus.jsx';
import ScrollMeasure from './components/ScrollMeasure.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import Stopwatch from './components/Stopwatch.jsx';
import FocusForm from './components/FocusForm.jsx';
import TestLab from './components/TestLab.jsx';

export default function App() {
  return (
    <main>
      <h1>Refs Lab – useRef &amp; Direct DOM Access</h1>
      <RefCounter />
      <SearchFocus />
      <ScrollMeasure />
      <ConfirmDialog />
      <Stopwatch />
      <FocusForm />
      <TestLab />
    </main>
  );
}