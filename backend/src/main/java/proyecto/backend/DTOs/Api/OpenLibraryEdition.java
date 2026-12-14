package proyecto.backend.DTOs.Api;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public class OpenLibraryEdition {
    private String key;
    private String title;

    @JsonProperty("cover_i")
    private Long coverId;

    private List<String> language;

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

    public Long getCoverId() {
        return coverId;
    }

    public void setCoverId(Long coverId) {
        this.coverId = coverId;
    }

    public List<String> getLanguage() {
        return language;
    }

    public void setLanguage(List<String> language) {
        this.language = language;
    }
}
