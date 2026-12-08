import HeroOrbitalHub from './HeroOrbitalHub';
import AdvancedJabalpurMap from './AdvancedJabalpurMap';
export default function GovtCommandView({hero,stats,mapProps,alerts}){
  return <><HeroOrbitalHub {...hero}/>{stats}<div className="dashboard-grid"><AdvancedJabalpurMap {...mapProps} compact/>{alerts}</div></>;
}
