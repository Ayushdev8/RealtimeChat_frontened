
import ProtectedRouteCom from "@/component/protectedRoute";
import NavbarCom from "../navbar";

function LayoutDashboard({children}){
    return(
        <div>
            <ProtectedRouteCom>
            <NavbarCom/>
            
            {children}
            </ProtectedRouteCom>


        </div>
    )
}
export default LayoutDashboard;