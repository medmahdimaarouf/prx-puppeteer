
-Tasks.
    - Browsers tasks.
        - New Page
        - Close page.
        - Crawl
        - Crawl all.
        - Click
        - Download
        - Input
        - Hover
        - Text
        - Scroll

```
@Proxtarctor({
    /***
        This include proxtractor drivers layers .
            + Browser agent drivers.
                - proxtracor puppeteeur .
                - proxtractor selenium .
                - proxtractor Phantom .
                ...
            + Http agent drivers
                - proxtractor Axios .
                ...
    **/
    drivers:[],
    /***
        This include customized tasks + driver preefined tasks.
    **/
    tasks:[],
    /**
        This define the tasks hirarchy in xml format.
    */
    template:"robot.xml"
})
export class Project{
    /*
        Project lifesycles to be implemented here .
    */
}
```