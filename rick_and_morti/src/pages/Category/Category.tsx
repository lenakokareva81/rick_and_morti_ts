import { useState, useRef, useCallback, lazy } from "react";
import { Link, useParams } from "react-router-dom"
import ListGroup from 'react-bootstrap/ListGroup'
import { ListGroupItem } from "./ListGroup";
import { useSearchLocations } from "../../hooks";
import { CATEGORY } from "../../constants/CategoryElements";
// import { Form, Button } from 'react-bootstrap'
// import { CATEGORY } from "../../constants/CategoryElements";

export default function Category() {
    const { categoryname } = useParams()
    const [pageNumber, setPageNumber] = useState<number>(1)
    const LAST_VISIBLE_ELEMENT: number = 5

    const { loading,
        error,
        elements,
        hasMore } = useSearchLocations(pageNumber)

    const observer = useRef();
    const lastNodeRef = useCallback((node) => {
        if (loading) return;
        if (observer.current) {
            observer.current.disconnect();
        }
        observer.current = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasMore) {
                setPageNumber(prevState => prevState + 1)
            }
        }
        )
        if (node) {
            observer.current.observe(node)
        }
    }, [loading, hasMore])


    return (
        <>
            <ListGroup>
                {elements && elements.map((item, index) => {
                    if (elements.length - LAST_VISIBLE_ELEMENT === index + 1) {
                        return (<>
                            <ListGroup.Item ref={lastNodeRef} key={index}>
                                <ListGroupItem
                                    categoryname={categoryname}
                                    id={item.id}
                                    name={item.name} />
                            </ListGroup.Item>
                        </>)
                    } else {
                        return (<>
                            <ListGroup.Item key={index}>
                                <ListGroupItem
                                    categoryname={categoryname}
                                    id={item.id}
                                    name={item.name} />
                            </ListGroup.Item>
                        </>)
                    }
                })
                }

            </ListGroup >
            {loading && <>loading....</>}
            {error && <>error</>}
        </>
    )
}