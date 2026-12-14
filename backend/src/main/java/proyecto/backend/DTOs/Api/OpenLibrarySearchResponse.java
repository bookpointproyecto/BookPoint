package proyecto.backend.DTOs.Api;

import java.util.List;

public class OpenLibrarySearchResponse {

    private Integer numFound;
    private List<OpenLibraryWork> docs;

    public Integer getNumFound() {
        return numFound;
    }

    public void setNumFound(Integer numFound) {
        this.numFound = numFound;
    }

    public List<OpenLibraryWork> getDocs() {
        return docs;
    }

    public void setDocs(List<OpenLibraryWork> docs) {
        this.docs = docs;
    }
}
