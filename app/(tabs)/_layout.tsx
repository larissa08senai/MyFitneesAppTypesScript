import { Tabs } from "expo-router";

export default function NavigationBar() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                headerStyle:{
                    backgroundColor: "#eac1ff"
                },
                headerTintColor: "#9f9fff",
                headerTitleStyle: {
                    fontWeight: "bold"
                },
                tabBarActiveTintColor: "#007dbd",
                tabBarInactiveTintColor: "#000",
                tabBarLabelStyle: {
                    fontSize: 14,
                    fontWeight: "bold"
                },
                tabBarStyle: {
                    backgroundColor: "#89c9ff",
                    height: 60,
                    paddingBottom: 5
                }
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    
                }}
            />
            <Tabs.Screen
                name="explore"
                options={{
                    title: "Explorar"
                }}
            />
        </Tabs>
    );
}
