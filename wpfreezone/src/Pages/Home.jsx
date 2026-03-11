import { PLUGINS } from "../Data/plugins";
import PluginCard from "../Components/PlugCard";

export default function HomePage({ nav }) {
    return (
        <div>

            <h1>Featured Plugins</h1>

            <div>
                {PLUGINS.slice(0, 4).map(p => (
                    <PluginCard
                        key={p.id}
                        plugin={p}
                        onClick={(item) => nav("detail", item, "plugin")}
                    />
                ))}
            </div>

        </div>
    );
}