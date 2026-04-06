import { ComponentExample } from "@/components/component-example";
import { Button } from "@/components/ui/button";
import Hero from "./_components/Hero";
import { PopularCityList } from "./_components/PopularCityList";
export default function Page() {
    return (
        <div>
            <Hero />
            <PopularCityList />
        </div>
    );
}