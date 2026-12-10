
package com.eventhub.dto;

public class EventPageResponse {

    private Long id;
    private Long eventId;
    private String headline;
    private String subheadline;
    private String about;
    private String bannerImageUrl;
    private String theme;
    private String primaryColor;

    public EventPageResponse(
            Long id,
            Long eventId,
            String headline,
            String subheadline,
            String about,
            String bannerImageUrl,
            String theme,
            String primaryColor) {

        this.id = id;
        this.eventId = eventId;
        this.headline = headline;
        this.subheadline = subheadline;
        this.about = about;
        this.bannerImageUrl = bannerImageUrl;
        this.theme = theme;
        this.primaryColor = primaryColor;
    }

    public Long getId() {
        return id;
    }

    public Long getEventId() {
        return eventId;
    }

    public String getHeadline() {
        return headline;
    }

    public String getSubheadline() {
        return subheadline;
    }

    public String getAbout() {
        return about;
    }

    public String getBannerImageUrl() {
        return bannerImageUrl;
    }

    public String getTheme() {
        return theme;
    }

    public String getPrimaryColor() {
        return primaryColor;
    }
}
