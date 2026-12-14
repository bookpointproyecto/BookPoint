package proyecto.backend.DTOs.Api;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public class OpenLibraryWork {

    private String key;
    private String title;
    private OpenLibraryEditionsResponse editions;

    @JsonProperty("author_name")
    private List<String> authorName;

    @JsonProperty("cover_i")
    private Long coverId;

    public String getKey() {
        return key;
    }

    public void setKey(String key) {
        this.key = key;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public List<String> getAuthorName() {
        return authorName;
    }

    public void setAuthorName(List<String> authorName) {
        this.authorName = authorName;
    }

    public Long getCoverId() {
        return coverId;
    }

    public void setCoverId(Long coverId) {
        this.coverId = coverId;
    }

    public OpenLibraryEditionsResponse getEditions() {
        return editions;
    }

    public void setEditions(OpenLibraryEditionsResponse editions) {
        this.editions = editions;
    }
}
