import { useEffect, useState, type ComponentType } from "react";
import { fetchUserPlugins } from "../api/pluginsApi";

export default function PluginLoader() {
    const [plugins, setPlugins] = useState<{ name: string; path: string; }[]>([]);

    useEffect(() => {
        (async () => {
            const userPlugins = await fetchUserPlugins();
            console.log("userPlugins:", userPlugins)
            setPlugins(userPlugins);
        })();
    }, []);

    return (
        <div>
            <h2>🧩 Loaded Plugins</h2>
            {plugins.map((plugin, i) => (
                <DynamicPlugin key={i} plugin={plugin} />
            ))}
        </div>
    );
}

type PluginInfo = {
    name: string;
    path: string;
};

export function DynamicPlugin({ plugin }: { plugin: PluginInfo }) {
    const [Component, setComponent] = useState<ComponentType | null>(null);

    useEffect(() => {
        import(/* @vite-ignore */ `${plugin.path}`).then((mod) => {
            setComponent(() => mod.default);
        });
    }, [plugin.path]);

    if (!Component) return <div>Loading {plugin.name}...</div>;
    return <Component />;
}