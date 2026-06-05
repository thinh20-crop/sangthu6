import { useState } from "react";

export default function useSearch(data) {
     const [SearchTerm,  setSearchTerm] = useState("");

     const filteredData = data.filter((item) =>
        item.ten.toLowerCase().includes(SearchTerm.toLowerCase())
    )

    return {
        SearchTerm,
        setSearchTerm,
        filteredData,
    };
}