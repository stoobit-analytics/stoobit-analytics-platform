package mapper

import (
	api "github.com/stoobit-analytics-backend/generated"
	"github.com/stoobit-analytics-backend/types"
)

func ToDashboardDto(d types.Dashboard) api.DashboardDto {
	return api.DashboardDto{
		Id:        d.Id,
		ProjectId: d.ProjectId,
		Title:     d.Title,
		Subtitle:  d.Subtitle,
		UrlId:     d.UrlId,
	}
}
func ToDashboardDtos(ds []types.Dashboard) []api.DashboardDto {
	dtos := make([]api.DashboardDto, len(ds))
	for i, d := range ds {
		dtos[i] = ToDashboardDto(d)
	}
	return dtos
}

func ToDashboardExpandedDto(d types.Dashboard, sections []types.DashboardSection) api.DashboardExpandedDto {

	dtoSections := make([]api.DashboardSectionDto, len(sections))

	for i, s := range sections {
		dtoSections[i] = toDashboardSectionDto(s)
	}

	return api.DashboardExpandedDto{
		Id:        d.Id,
		ProjectId: d.ProjectId,
		Title:     d.Title,
		Subtitle:  d.Subtitle,
		UrlId:     d.UrlId,
		Sections:  &dtoSections,
	}
}

func toDashboardSectionDto(section types.DashboardSection) api.DashboardSectionDto {

	widgets := make([]api.WidgetDto, len(section.Widgets))

	for i, w := range section.Widgets {
		widgets[i] = toWidgetDto(w)
	}

	return api.DashboardSectionDto{
		SectionId:    section.Id,
		SectionTitle: section.Title,
		Widgets:      &widgets,
	}
}

func toWidgetDto(widget types.Widget) api.WidgetDto {

	filters := make([]api.TagDto, len(widget.Filters))
	for i, filter := range widget.Filters {
		filters[i] = toTagDto(filter)
	}
	//endTime, _ := time.Parse(time.RFC3339, widget.EndTime)
	//startTime, _ := time.Parse(time.RFC3339, widget.StartTime)

	return api.WidgetDto{
		Breakdown:   widget.Breakdown,
		Description: widget.Description,
		EndTime:     widget.EndTime,
		Filters:     filters,
		Group:       toTagDto(widget.Group),
		StartTime:   widget.StartTime,
		Title:       widget.Title,
		Type:        widget.Type,
		UniqueUsers: widget.UniqueUsers,
	}
}

func toTagDto(tag types.Tag) api.TagDto {
	return api.TagDto{
		Key:    tag.Key,
		Values: tag.Values,
	}
}
