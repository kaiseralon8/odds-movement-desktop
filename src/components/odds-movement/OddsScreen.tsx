import '../../styles/oddsMovement.css'
import '../../styles/rightPanel.css'
import '../../styles/sidebar.css'
import { RightPanel } from '../right-panel/RightPanel'
import { SidebarNav } from '../sidebar/SidebarNav'
import { OddsMovementSection } from './OddsMovementSection'

export function OddsScreen() {
  return (
    <div className="layoutWithSidebar">
      <SidebarNav />
      <div className="layoutMain">
        <div className="container oddsScreen">
          <OddsMovementSection />
        </div>
      </div>
      <RightPanel />
    </div>
  )
}
