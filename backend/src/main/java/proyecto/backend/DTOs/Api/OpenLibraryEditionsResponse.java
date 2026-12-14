package proyecto.backend.DTOs.Api;

import java.util.List;

public class OpenLibraryEditionsResponse {
    private Integer numFound;
    private List<OpenLibraryEdition> docs;

    public Integer getNumFound() {
        return numFound;
    }

    public void setNumFound(Integer numFound) {
        this.numFound = numFound;
    }

    public List<OpenLibraryEdition> getDocs() {
        return docs;
    }

    public void setDocs(List<OpenLibraryEdition> docs) {
        this.docs = docs;
    }
}
