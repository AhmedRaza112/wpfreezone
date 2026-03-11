import Stars from "../Stars";

export default function PluginCard({ plugin, onClick }) {
    return (
        <div onClick={() => onClick(plugin)}>
            <div>{plugin.icon}</div>

            <h3>{plugin.name}</h3>

            <p>{plugin.desc}</p>

            <Stars r={plugin.rating} />

            <button>Download</button>
        </div>
    );
}