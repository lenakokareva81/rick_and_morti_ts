import { useState } from "react";
import { Link } from "react-router-dom";

interface ListGroupItemProps {
    categoryname: string|undefined,//хотела бы сюда поставить CATEGORY.CHARACTERS|CATEGORY.EPISODE|CATEGORY.LOCATION
    id: number | string,
    name: string,
}

export function ListGroupItem({ categoryname, id, name }: ListGroupItemProps) {

    const [isHovered, setIsHovered] = useState(false);

    return (
        <Link
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            to={`/category/${categoryname}/${id}`}
            style={{
                textDecoration: 'none',
                color: isHovered ? 'blue' : 'grey',
            }}
        >
            {name}
        </Link >

    )
}