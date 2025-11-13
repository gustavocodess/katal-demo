/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatIcon: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/icon").KatIcon>, never> & KatIcon._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/icon").KatIcon>>;
export declare namespace KatIcon {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/icon').KatIcon;
    interface _OwnProps {
        /** Name of the icon */
        name: Name;
        /** Size of the icon */
        size?: Size;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Name = 
    /** ac_unit icon */
    'ac_unit'
    /** access_alarm icon */
     | 'access_alarm'
    /** access_alarms icon */
     | 'access_alarms'
    /** access_time icon */
     | 'access_time'
    /** accessibility icon */
     | 'accessibility'
    /** accessible icon */
     | 'accessible'
    /** account_balance icon */
     | 'account_balance'
    /** account_balance_wallet icon */
     | 'account_balance_wallet'
    /** account_box icon */
     | 'account_box'
    /** account_circle icon */
     | 'account_circle'
    /** adb icon */
     | 'adb'
    /** add icon */
     | 'add'
    /** add_a_photo icon */
     | 'add_a_photo'
    /** add_alarm icon */
     | 'add_alarm'
    /** add_alert icon */
     | 'add_alert'
    /** add_box icon */
     | 'add_box'
    /** add_circle icon */
     | 'add_circle'
    /** add_circle_outline icon */
     | 'add_circle_outline'
    /** add_location icon */
     | 'add_location'
    /** add_shopping_cart icon */
     | 'add_shopping_cart'
    /** add_to_photos icon */
     | 'add_to_photos'
    /** add_to_queue icon */
     | 'add_to_queue'
    /** adjust icon */
     | 'adjust'
    /** airline_seat_flat icon */
     | 'airline_seat_flat'
    /** airline_seat_flat_angled icon */
     | 'airline_seat_flat_angled'
    /** airline_seat_individual_suite icon */
     | 'airline_seat_individual_suite'
    /** airline_seat_legroom_extra icon */
     | 'airline_seat_legroom_extra'
    /** airline_seat_legroom_normal icon */
     | 'airline_seat_legroom_normal'
    /** airline_seat_legroom_reduced icon */
     | 'airline_seat_legroom_reduced'
    /** airline_seat_recline_extra icon */
     | 'airline_seat_recline_extra'
    /** airline_seat_recline_normal icon */
     | 'airline_seat_recline_normal'
    /** airplanemode_active icon */
     | 'airplanemode_active'
    /** airplanemode_inactive icon */
     | 'airplanemode_inactive'
    /** airplanemode_off icon */
     | 'airplanemode_off'
    /** airplanemode_on icon */
     | 'airplanemode_on'
    /** airplay icon */
     | 'airplay'
    /** airport_shuttle icon */
     | 'airport_shuttle'
    /** alarm icon */
     | 'alarm'
    /** alarm_add icon */
     | 'alarm_add'
    /** alarm_off icon */
     | 'alarm_off'
    /** alarm_on icon */
     | 'alarm_on'
    /** album icon */
     | 'album'
    /** alert icon */
     | 'alert'
    /** alert-circle icon */
     | 'alert-circle'
    /** alert-circle-fill icon */
     | 'alert-circle-fill'
    /** alert-fill icon */
     | 'alert-fill'
    /** all_filters icon */
     | 'all_filters'
    /** all_inclusive icon */
     | 'all_inclusive'
    /** all_out icon */
     | 'all_out'
    /** android icon */
     | 'android'
    /** announcement icon */
     | 'announcement'
    /** aperture icon */
     | 'aperture'
    /** apps icon */
     | 'apps'
    /** archive icon */
     | 'archive'
    /** arrow-down icon */
     | 'arrow-down'
    /** arrow-left icon */
     | 'arrow-left'
    /** arrow-right icon */
     | 'arrow-right'
    /** arrow-up icon */
     | 'arrow-up'
    /** arrow_back icon */
     | 'arrow_back'
    /** arrow_downward icon */
     | 'arrow_downward'
    /** arrow_drop_down icon */
     | 'arrow_drop_down'
    /** arrow_drop_down_circle icon */
     | 'arrow_drop_down_circle'
    /** arrow_drop_up icon */
     | 'arrow_drop_up'
    /** arrow_forward icon */
     | 'arrow_forward'
    /** arrow_upward icon */
     | 'arrow_upward'
    /** art_track icon */
     | 'art_track'
    /** aspect_ratio icon */
     | 'aspect_ratio'
    /** assessment icon */
     | 'assessment'
    /** assignment icon */
     | 'assignment'
    /** assignment_ind icon */
     | 'assignment_ind'
    /** assignment_late icon */
     | 'assignment_late'
    /** assignment_return icon */
     | 'assignment_return'
    /** assignment_returned icon */
     | 'assignment_returned'
    /** assignment_turned_in icon */
     | 'assignment_turned_in'
    /** assistant icon */
     | 'assistant'
    /** assistant_photo icon */
     | 'assistant_photo'
    /** attach_file icon */
     | 'attach_file'
    /** attach_money icon */
     | 'attach_money'
    /** attachment icon */
     | 'attachment'
    /** audiotrack icon */
     | 'audiotrack'
    /** autorenew icon */
     | 'autorenew'
    /** av_timer icon */
     | 'av_timer'
    /** backspace icon */
     | 'backspace'
    /** backup icon */
     | 'backup'
    /** barcode icon */
     | 'barcode'
    /** battery_alert icon */
     | 'battery_alert'
    /** battery_charging_full icon */
     | 'battery_charging_full'
    /** battery_full icon */
     | 'battery_full'
    /** battery_std icon */
     | 'battery_std'
    /** battery_unknown icon */
     | 'battery_unknown'
    /** beach_access icon */
     | 'beach_access'
    /** beenhere icon */
     | 'beenhere'
    /** block icon */
     | 'block'
    /** bluetooth icon */
     | 'bluetooth'
    /** bluetooth_audio icon */
     | 'bluetooth_audio'
    /** bluetooth_connected icon */
     | 'bluetooth_connected'
    /** bluetooth_disabled icon */
     | 'bluetooth_disabled'
    /** bluetooth_searching icon */
     | 'bluetooth_searching'
    /** blur_circular icon */
     | 'blur_circular'
    /** blur_linear icon */
     | 'blur_linear'
    /** blur_off icon */
     | 'blur_off'
    /** blur_on icon */
     | 'blur_on'
    /** book icon */
     | 'book'
    /** bookmark icon */
     | 'bookmark'
    /** bookmark_border icon */
     | 'bookmark_border'
    /** bookmark_outline icon */
     | 'bookmark_outline'
    /** border_all icon */
     | 'border_all'
    /** border_bottom icon */
     | 'border_bottom'
    /** border_clear icon */
     | 'border_clear'
    /** border_color icon */
     | 'border_color'
    /** border_horizontal icon */
     | 'border_horizontal'
    /** border_inner icon */
     | 'border_inner'
    /** border_left icon */
     | 'border_left'
    /** border_outer icon */
     | 'border_outer'
    /** border_right icon */
     | 'border_right'
    /** border_style icon */
     | 'border_style'
    /** border_top icon */
     | 'border_top'
    /** border_vertical icon */
     | 'border_vertical'
    /** box icon */
     | 'box'
    /** branding_watermark icon */
     | 'branding_watermark'
    /** brightness_auto icon */
     | 'brightness_auto'
    /** brightness_five icon */
     | 'brightness_five'
    /** brightness_four icon */
     | 'brightness_four'
    /** brightness_high icon */
     | 'brightness_high'
    /** brightness_low icon */
     | 'brightness_low'
    /** brightness_medium icon */
     | 'brightness_medium'
    /** brightness_one icon */
     | 'brightness_one'
    /** brightness_seven icon */
     | 'brightness_seven'
    /** brightness_six icon */
     | 'brightness_six'
    /** brightness_three icon */
     | 'brightness_three'
    /** brightness_two icon */
     | 'brightness_two'
    /** broken_image icon */
     | 'broken_image'
    /** brush icon */
     | 'brush'
    /** bubble_chart icon */
     | 'bubble_chart'
    /** bug_report icon */
     | 'bug_report'
    /** build icon */
     | 'build'
    /** burst_mode icon */
     | 'burst_mode'
    /** business icon */
     | 'business'
    /** business_center icon */
     | 'business_center'
    /** cached icon */
     | 'cached'
    /** cake icon */
     | 'cake'
    /** calendar icon */
     | 'calendar'
    /** calendar-alt icon */
     | 'calendar-alt'
    /** call icon */
     | 'call'
    /** call_end icon */
     | 'call_end'
    /** call_made icon */
     | 'call_made'
    /** call_merge icon */
     | 'call_merge'
    /** call_missed icon */
     | 'call_missed'
    /** call_missed_outgoing icon */
     | 'call_missed_outgoing'
    /** call_received icon */
     | 'call_received'
    /** call_split icon */
     | 'call_split'
    /** call_to_action icon */
     | 'call_to_action'
    /** camera icon */
     | 'camera'
    /** camera-fill icon */
     | 'camera-fill'
    /** camera_alt icon */
     | 'camera_alt'
    /** camera_enhance icon */
     | 'camera_enhance'
    /** camera_filter icon */
     | 'camera_filter'
    /** camera_front icon */
     | 'camera_front'
    /** camera_rear icon */
     | 'camera_rear'
    /** camera_roll icon */
     | 'camera_roll'
    /** cancel icon */
     | 'cancel'
    /** card_giftcard icon */
     | 'card_giftcard'
    /** card_membership icon */
     | 'card_membership'
    /** card_travel icon */
     | 'card_travel'
    /** casino icon */
     | 'casino'
    /** cast icon */
     | 'cast'
    /** cast_connected icon */
     | 'cast_connected'
    /** center_focus_strong icon */
     | 'center_focus_strong'
    /** center_focus_weak icon */
     | 'center_focus_weak'
    /** change_history icon */
     | 'change_history'
    /** chat icon */
     | 'chat'
    /** chat-bubbles icon */
     | 'chat-bubbles'
    /** chat_bubble icon */
     | 'chat_bubble'
    /** chat_bubble_outline icon */
     | 'chat_bubble_outline'
    /** check icon */
     | 'check'
    /** check_box icon */
     | 'check_box'
    /** check_box_outline_blank icon */
     | 'check_box_outline_blank'
    /** check_circle icon */
     | 'check_circle'
    /** checkmark icon */
     | 'checkmark'
    /** checkmark-circle icon */
     | 'checkmark-circle'
    /** checkmark-circle-fill icon */
     | 'checkmark-circle-fill'
    /** chevron-down icon */
     | 'chevron-down'
    /** chevron-left icon */
     | 'chevron-left'
    /** chevron-right icon */
     | 'chevron-right'
    /** chevron-right-bold icon */
     | 'chevron-right-bold'
    /** chevron-up icon */
     | 'chevron-up'
    /** child_care icon */
     | 'child_care'
    /** child_friendly icon */
     | 'child_friendly'
    /** chrome_reader_mode icon */
     | 'chrome_reader_mode'
    /** class icon */
     | 'class'
    /** clear icon */
     | 'clear'
    /** clear_all icon */
     | 'clear_all'
    /** clock icon */
     | 'clock'
    /** clock-fill icon */
     | 'clock-fill'
    /** close icon */
     | 'close'
    /** closed_caption icon */
     | 'closed_caption'
    /** cloud icon */
     | 'cloud'
    /** cloud_circle icon */
     | 'cloud_circle'
    /** cloud_done icon */
     | 'cloud_done'
    /** cloud_download icon */
     | 'cloud_download'
    /** cloud_off icon */
     | 'cloud_off'
    /** cloud_queue icon */
     | 'cloud_queue'
    /** cloud_upload icon */
     | 'cloud_upload'
    /** code icon */
     | 'code'
    /** collections icon */
     | 'collections'
    /** collections_bookmark icon */
     | 'collections_bookmark'
    /** color_lens icon */
     | 'color_lens'
    /** colorize icon */
     | 'colorize'
    /** comment icon */
     | 'comment'
    /** compare icon */
     | 'compare'
    /** compare_arrows icon */
     | 'compare_arrows'
    /** computer icon */
     | 'computer'
    /** confirmation_num icon */
     | 'confirmation_num'
    /** confirmation_number icon */
     | 'confirmation_number'
    /** contact_mail icon */
     | 'contact_mail'
    /** contact_phone icon */
     | 'contact_phone'
    /** contacts icon */
     | 'contacts'
    /** content_copy icon */
     | 'content_copy'
    /** content_cut icon */
     | 'content_cut'
    /** content_paste icon */
     | 'content_paste'
    /** control_point icon */
     | 'control_point'
    /** control_point_duplicate icon */
     | 'control_point_duplicate'
    /** copyright icon */
     | 'copyright'
    /** create icon */
     | 'create'
    /** create_new_folder icon */
     | 'create_new_folder'
    /** credit_card icon */
     | 'credit_card'
    /** crop icon */
     | 'crop'
    /** crop_din icon */
     | 'crop_din'
    /** crop_five_four icon */
     | 'crop_five_four'
    /** crop_free icon */
     | 'crop_free'
    /** crop_landscape icon */
     | 'crop_landscape'
    /** crop_onesix_nine icon */
     | 'crop_onesix_nine'
    /** crop_original icon */
     | 'crop_original'
    /** crop_portrait icon */
     | 'crop_portrait'
    /** crop_rotate icon */
     | 'crop_rotate'
    /** crop_seven_five icon */
     | 'crop_seven_five'
    /** crop_square icon */
     | 'crop_square'
    /** crop_three_two icon */
     | 'crop_three_two'
    /** Alias for "alert-circle-fill" */
     | 'danger'
    /** dashboard icon */
     | 'dashboard'
    /** data_usage icon */
     | 'data_usage'
    /** date_range icon */
     | 'date_range'
    /** dehaze icon */
     | 'dehaze'
    /** delete icon */
     | 'delete'
    /** delete_forever icon */
     | 'delete_forever'
    /** delete_sweep icon */
     | 'delete_sweep'
    /** description icon */
     | 'description'
    /** desktop_mac icon */
     | 'desktop_mac'
    /** desktop_windows icon */
     | 'desktop_windows'
    /** details icon */
     | 'details'
    /** developer_board icon */
     | 'developer_board'
    /** developer_mode icon */
     | 'developer_mode'
    /** device_hub icon */
     | 'device_hub'
    /** devices icon */
     | 'devices'
    /** devices_other icon */
     | 'devices_other'
    /** dialer_sip icon */
     | 'dialer_sip'
    /** dialpad icon */
     | 'dialpad'
    /** directions icon */
     | 'directions'
    /** directions_bike icon */
     | 'directions_bike'
    /** directions_boat icon */
     | 'directions_boat'
    /** directions_bus icon */
     | 'directions_bus'
    /** directions_car icon */
     | 'directions_car'
    /** directions_ferry icon */
     | 'directions_ferry'
    /** directions_railway icon */
     | 'directions_railway'
    /** directions_run icon */
     | 'directions_run'
    /** directions_subway icon */
     | 'directions_subway'
    /** directions_train icon */
     | 'directions_train'
    /** directions_transit icon */
     | 'directions_transit'
    /** directions_walk icon */
     | 'directions_walk'
    /** disc_full icon */
     | 'disc_full'
    /** dnd_forwardslash icon */
     | 'dnd_forwardslash'
    /** dns icon */
     | 'dns'
    /** do_not_disturb icon */
     | 'do_not_disturb'
    /** do_not_disturb_alt icon */
     | 'do_not_disturb_alt'
    /** do_not_disturb_off icon */
     | 'do_not_disturb_off'
    /** do_not_disturb_on icon */
     | 'do_not_disturb_on'
    /** dock icon */
     | 'dock'
    /** domain icon */
     | 'domain'
    /** done icon */
     | 'done'
    /** done_all icon */
     | 'done_all'
    /** donut_large icon */
     | 'donut_large'
    /** donut_small icon */
     | 'donut_small'
    /** drafts icon */
     | 'drafts'
    /** drag-and-drop icon */
     | 'drag-and-drop'
    /** drag_handle icon */
     | 'drag_handle'
    /** drive_eta icon */
     | 'drive_eta'
    /** dvr icon */
     | 'dvr'
    /** edit icon */
     | 'edit'
    /** edit_location icon */
     | 'edit_location'
    /** eject icon */
     | 'eject'
    /** email icon */
     | 'email'
    /** email_fill icon */
     | 'email_fill'
    /** emails icon */
     | 'emails'
    /** enhance_photo_translate icon */
     | 'enhance_photo_translate'
    /** enhanced_encryption icon */
     | 'enhanced_encryption'
    /** equalizer icon */
     | 'equalizer'
    /** error icon */
     | 'error'
    /** error_outline icon */
     | 'error_outline'
    /** euro_symbol icon */
     | 'euro_symbol'
    /** ev_station icon */
     | 'ev_station'
    /** event icon */
     | 'event'
    /** event_available icon */
     | 'event_available'
    /** event_busy icon */
     | 'event_busy'
    /** event_note icon */
     | 'event_note'
    /** event_seat icon */
     | 'event_seat'
    /** Alias for "x" */
     | 'exit'
    /** exit_to_app icon */
     | 'exit_to_app'
    /** expand_less icon */
     | 'expand_less'
    /** expand_more icon */
     | 'expand_more'
    /** explicit icon */
     | 'explicit'
    /** explore icon */
     | 'explore'
    /** exposure icon */
     | 'exposure'
    /** exposure_minus_one icon */
     | 'exposure_minus_one'
    /** exposure_minus_two icon */
     | 'exposure_minus_two'
    /** exposure_neg_one icon */
     | 'exposure_neg_one'
    /** exposure_neg_two icon */
     | 'exposure_neg_two'
    /** exposure_plus_one icon */
     | 'exposure_plus_one'
    /** exposure_plus_two icon */
     | 'exposure_plus_two'
    /** exposure_zero icon */
     | 'exposure_zero'
    /** extension icon */
     | 'extension'
    /** face icon */
     | 'face'
    /** fast_forward icon */
     | 'fast_forward'
    /** fast_rewind icon */
     | 'fast_rewind'
    /** favorite icon */
     | 'favorite'
    /** favorite_border icon */
     | 'favorite_border'
    /** favorite_outline icon */
     | 'favorite_outline'
    /** featured_play_list icon */
     | 'featured_play_list'
    /** featured_video icon */
     | 'featured_video'
    /** feedback icon */
     | 'feedback'
    /** fiber_dvr icon */
     | 'fiber_dvr'
    /** fiber_manual_record icon */
     | 'fiber_manual_record'
    /** fiber_new icon */
     | 'fiber_new'
    /** fiber_pin icon */
     | 'fiber_pin'
    /** fiber_smart_record icon */
     | 'fiber_smart_record'
    /** file_download icon */
     | 'file_download'
    /** file_upload icon */
     | 'file_upload'
    /** filter icon */
     | 'filter'
    /** filter_b_and_w icon */
     | 'filter_b_and_w'
    /** filter_center_focus icon */
     | 'filter_center_focus'
    /** filter_drama icon */
     | 'filter_drama'
    /** filter_eight icon */
     | 'filter_eight'
    /** filter_five icon */
     | 'filter_five'
    /** filter_four icon */
     | 'filter_four'
    /** filter_frames icon */
     | 'filter_frames'
    /** filter_hdr icon */
     | 'filter_hdr'
    /** filter_list icon */
     | 'filter_list'
    /** filter_nine icon */
     | 'filter_nine'
    /** filter_nine_plus icon */
     | 'filter_nine_plus'
    /** filter_none icon */
     | 'filter_none'
    /** filter_one icon */
     | 'filter_one'
    /** filter_seven icon */
     | 'filter_seven'
    /** filter_six icon */
     | 'filter_six'
    /** filter_three icon */
     | 'filter_three'
    /** filter_tilt_shift icon */
     | 'filter_tilt_shift'
    /** filter_two icon */
     | 'filter_two'
    /** filter_vintage icon */
     | 'filter_vintage'
    /** find_in_page icon */
     | 'find_in_page'
    /** find_replace icon */
     | 'find_replace'
    /** fingerprint icon */
     | 'fingerprint'
    /** first_page icon */
     | 'first_page'
    /** fitness_center icon */
     | 'fitness_center'
    /** flag icon */
     | 'flag'
    /** UAE flag icon */
     | 'flag-ae'
    /** Albania flag icon */
     | 'flag-al'
    /** Armenia flag icon */
     | 'flag-am'
    /** Austria flag icon */
     | 'flag-at'
    /** Australia flag icon */
     | 'flag-au'
    /** Bosnia and Herzegovina flag icon */
     | 'flag-ba'
    /** Belgium flag icon */
     | 'flag-be'
    /** Bulgaria flag icon */
     | 'flag-bg'
    /** Bahrain flag icon */
     | 'flag-bh'
    /** Brazil flag icon */
     | 'flag-br'
    /** Belarus flag icon */
     | 'flag-by'
    /** Canada flag icon */
     | 'flag-ca'
    /** Switzerland flag icon */
     | 'flag-ch'
    /** Chile flag icon */
     | 'flag-cl'
    /** China flag icon */
     | 'flag-cn'
    /** Colombia flag icon */
     | 'flag-co'
    /** Cyprus flag icon */
     | 'flag-cy'
    /** Czech Republic flag icon */
     | 'flag-cz'
    /** Germany flag icon */
     | 'flag-de'
    /** Denmark flag icon */
     | 'flag-dk'
    /** Dominican Republic flag icon */
     | 'flag-do'
    /** Estonia flag icon */
     | 'flag-ee'
    /** Egypt flag icon */
     | 'flag-eg'
    /** Spain flag icon */
     | 'flag-es'
    /** European Union flag icon */
     | 'flag-eu'
    /** Finland flag icon */
     | 'flag-fi'
    /** France flag icon */
     | 'flag-fr'
    /** Great Britain flag icon */
     | 'flag-gb'
    /** Georgia flag icon */
     | 'flag-ge'
    /** Greece flag icon */
     | 'flag-gr'
    /** Hong Kong flag icon */
     | 'flag-hk'
    /** Croatia flag icon */
     | 'flag-hr'
    /** Hungary flag icon */
     | 'flag-hu'
    /** Ireland flag icon */
     | 'flag-ie'
    /** Israel flag icon */
     | 'flag-il'
    /** India flag icon */
     | 'flag-in'
    /** Iceland flag icon */
     | 'flag-is'
    /** Italy flag icon */
     | 'flag-it'
    /** Jordan flag icon */
     | 'flag-jo'
    /** Japan flag icon */
     | 'flag-jp'
    /** North Korea flag icon */
     | 'flag-kp'
    /** South Korea flag icon */
     | 'flag-kr'
    /** Kuwait flag icon */
     | 'flag-kw'
    /** Lebanon flag icon */
     | 'flag-lb'
    /** Liechtenstein flag icon */
     | 'flag-li'
    /** Lithuania flag icon */
     | 'flag-lt'
    /** Luxembourg flag icon */
     | 'flag-lu'
    /** Latvia flag icon */
     | 'flag-lv'
    /** Morocco flag icon */
     | 'flag-ma'
    /** Moldova flag icon */
     | 'flag-md'
    /** Montenegro flag icon */
     | 'flag-me'
    /** Macedonia flag icon */
     | 'flag-mk'
    /** Malta flag icon */
     | 'flag-mt'
    /** Mexico flag icon */
     | 'flag-mx'
    /** Malaysia flag icon */
     | 'flag-my'
    /** Nigeria flag icon */
     | 'flag-ng'
    /** Netherlands flag icon */
     | 'flag-nl'
    /** Norway flag icon */
     | 'flag-no'
    /** New Zealand flag icon */
     | 'flag-nz'
    /** Oman flag icon */
     | 'flag-om'
    /** Philippines flag icon */
     | 'flag-ph'
    /** Poland flag icon */
     | 'flag-pl'
    /** Portugal flag icon */
     | 'flag-pt'
    /** Qatar flag icon */
     | 'flag-qa'
    /** Romania flag icon */
     | 'flag-ro'
    /** Serbia flag icon */
     | 'flag-rs'
    /** Russia flag icon */
     | 'flag-ru'
    /** Saudi Arabia flag icon */
     | 'flag-sa'
    /** Sweden flag icon */
     | 'flag-se'
    /** Singapore flag icon */
     | 'flag-sg'
    /** Slovenia flag icon */
     | 'flag-si'
    /** Slovakia flag icon */
     | 'flag-sk'
    /** Turkey flag icon */
     | 'flag-tr'
    /** Ukraine flag icon */
     | 'flag-ua'
    /** United Kingdom flag icon */
     | 'flag-uk'
    /** United States flag icon */
     | 'flag-us'
    /** Kosovo flag icon */
     | 'flag-xk'
    /** South Africa flag icon */
     | 'flag-za'
    /** flare icon */
     | 'flare'
    /** flash_auto icon */
     | 'flash_auto'
    /** flash_off icon */
     | 'flash_off'
    /** flash_on icon */
     | 'flash_on'
    /** flight icon */
     | 'flight'
    /** flight_land icon */
     | 'flight_land'
    /** flight_takeoff icon */
     | 'flight_takeoff'
    /** flip icon */
     | 'flip'
    /** flip_to_back icon */
     | 'flip_to_back'
    /** flip_to_front icon */
     | 'flip_to_front'
    /** folder icon */
     | 'folder'
    /** folder_open icon */
     | 'folder_open'
    /** folder_shared icon */
     | 'folder_shared'
    /** folder_special icon */
     | 'folder_special'
    /** font_download icon */
     | 'font_download'
    /** format_align_center icon */
     | 'format_align_center'
    /** format_align_justify icon */
     | 'format_align_justify'
    /** format_align_left icon */
     | 'format_align_left'
    /** format_align_right icon */
     | 'format_align_right'
    /** format_bold icon */
     | 'format_bold'
    /** format_clear icon */
     | 'format_clear'
    /** format_color_fill icon */
     | 'format_color_fill'
    /** format_color_reset icon */
     | 'format_color_reset'
    /** format_color_text icon */
     | 'format_color_text'
    /** format_indent_decrease icon */
     | 'format_indent_decrease'
    /** format_indent_increase icon */
     | 'format_indent_increase'
    /** format_italic icon */
     | 'format_italic'
    /** format_line_spacing icon */
     | 'format_line_spacing'
    /** format_list_bulleted icon */
     | 'format_list_bulleted'
    /** format_list_numbered icon */
     | 'format_list_numbered'
    /** format_paint icon */
     | 'format_paint'
    /** format_quote icon */
     | 'format_quote'
    /** format_shapes icon */
     | 'format_shapes'
    /** format_size icon */
     | 'format_size'
    /** format_strikethrough icon */
     | 'format_strikethrough'
    /** format_textdirection_l_to_r icon */
     | 'format_textdirection_l_to_r'
    /** format_textdirection_r_to_l icon */
     | 'format_textdirection_r_to_l'
    /** format_underline icon */
     | 'format_underline'
    /** format_underlined icon */
     | 'format_underlined'
    /** forum icon */
     | 'forum'
    /** forward icon */
     | 'forward'
    /** forward_five icon */
     | 'forward_five'
    /** forward_onezero icon */
     | 'forward_onezero'
    /** forward_threezero icon */
     | 'forward_threezero'
    /** free_breakfast icon */
     | 'free_breakfast'
    /** fullscreen icon */
     | 'fullscreen'
    /** fullscreen_exit icon */
     | 'fullscreen_exit'
    /** functions icon */
     | 'functions'
    /** g_translate icon */
     | 'g_translate'
    /** gamepad icon */
     | 'gamepad'
    /** games icon */
     | 'games'
    /** gavel icon */
     | 'gavel'
    /** gear icon */
     | 'gear'
    /** gesture icon */
     | 'gesture'
    /** get_app icon */
     | 'get_app'
    /** gif icon */
     | 'gif'
    /** globe icon */
     | 'globe'
    /** golf_course icon */
     | 'golf_course'
    /** gps_fixed icon */
     | 'gps_fixed'
    /** gps_not_fixed icon */
     | 'gps_not_fixed'
    /** gps_off icon */
     | 'gps_off'
    /** grade icon */
     | 'grade'
    /** gradient icon */
     | 'gradient'
    /** grain icon */
     | 'grain'
    /** graph icon */
     | 'graph'
    /** graphic_eq icon */
     | 'graphic_eq'
    /** grid_off icon */
     | 'grid_off'
    /** grid_on icon */
     | 'grid_on'
    /** group icon */
     | 'group'
    /** group_add icon */
     | 'group_add'
    /** group_work icon */
     | 'group_work'
    /** hamburger icon */
     | 'hamburger'
    /** hd icon */
     | 'hd'
    /** hdr_off icon */
     | 'hdr_off'
    /** hdr_on icon */
     | 'hdr_on'
    /** hdr_strong icon */
     | 'hdr_strong'
    /** hdr_weak icon */
     | 'hdr_weak'
    /** headset icon */
     | 'headset'
    /** headset_mic icon */
     | 'headset_mic'
    /** healing icon */
     | 'healing'
    /** hearing icon */
     | 'hearing'
    /** help icon */
     | 'help'
    /** help_outline icon */
     | 'help_outline'
    /** high_quality icon */
     | 'high_quality'
    /** highlight icon */
     | 'highlight'
    /** highlight_off icon */
     | 'highlight_off'
    /** highlight_remove icon */
     | 'highlight_remove'
    /** Alias for "help_outline" */
     | 'hint'
    /** history icon */
     | 'history'
    /** home icon */
     | 'home'
    /** horn icon */
     | 'horn'
    /** hot_tub icon */
     | 'hot_tub'
    /** hotel icon */
     | 'hotel'
    /** hourglass_empty icon */
     | 'hourglass_empty'
    /** hourglass_full icon */
     | 'hourglass_full'
    /** http icon */
     | 'http'
    /** https icon */
     | 'https'
    /** image icon */
     | 'image'
    /** image_aspect_ratio icon */
     | 'image_aspect_ratio'
    /** import_contacts icon */
     | 'import_contacts'
    /** import_export icon */
     | 'import_export'
    /** important_devices icon */
     | 'important_devices'
    /** inbox icon */
     | 'inbox'
    /** indeterminate_check_box icon */
     | 'indeterminate_check_box'
    /** info icon */
     | 'info'
    /** info-circle icon */
     | 'info-circle'
    /** info-circle-fill icon */
     | 'info-circle-fill'
    /** info_outline icon */
     | 'info_outline'
    /** input icon */
     | 'input'
    /** insert_chart icon */
     | 'insert_chart'
    /** insert_comment icon */
     | 'insert_comment'
    /** insert_drive_file icon */
     | 'insert_drive_file'
    /** insert_emoticon icon */
     | 'insert_emoticon'
    /** insert_invitation icon */
     | 'insert_invitation'
    /** insert_link icon */
     | 'insert_link'
    /** insert_photo icon */
     | 'insert_photo'
    /** invert_colors icon */
     | 'invert_colors'
    /** invert_colors_off icon */
     | 'invert_colors_off'
    /** invert_colors_on icon */
     | 'invert_colors_on'
    /** iso icon */
     | 'iso'
    /** keyboard icon */
     | 'keyboard'
    /** keyboard_arrow_down icon */
     | 'keyboard_arrow_down'
    /** keyboard_arrow_left icon */
     | 'keyboard_arrow_left'
    /** keyboard_arrow_right icon */
     | 'keyboard_arrow_right'
    /** keyboard_arrow_up icon */
     | 'keyboard_arrow_up'
    /** keyboard_backspace icon */
     | 'keyboard_backspace'
    /** keyboard_capslock icon */
     | 'keyboard_capslock'
    /** keyboard_control icon */
     | 'keyboard_control'
    /** keyboard_hide icon */
     | 'keyboard_hide'
    /** keyboard_return icon */
     | 'keyboard_return'
    /** keyboard_tab icon */
     | 'keyboard_tab'
    /** keyboard_voice icon */
     | 'keyboard_voice'
    /** kitchen icon */
     | 'kitchen'
    /** label icon */
     | 'label'
    /** label_outline icon */
     | 'label_outline'
    /** landscape icon */
     | 'landscape'
    /** language icon */
     | 'language'
    /** laptop icon */
     | 'laptop'
    /** laptop_chromebook icon */
     | 'laptop_chromebook'
    /** laptop_mac icon */
     | 'laptop_mac'
    /** laptop_windows icon */
     | 'laptop_windows'
    /** last_page icon */
     | 'last_page'
    /** launch icon */
     | 'launch'
    /** layers icon */
     | 'layers'
    /** layers_clear icon */
     | 'layers_clear'
    /** leak_add icon */
     | 'leak_add'
    /** leak_remove icon */
     | 'leak_remove'
    /** lens icon */
     | 'lens'
    /** library_add icon */
     | 'library_add'
    /** library_books icon */
     | 'library_books'
    /** library_music icon */
     | 'library_music'
    /** lightbulb_outline icon */
     | 'lightbulb_outline'
    /** lightning icon */
     | 'lightning'
    /** lightning-fill icon */
     | 'lightning-fill'
    /** line_style icon */
     | 'line_style'
    /** line_weight icon */
     | 'line_weight'
    /** linear_scale icon */
     | 'linear_scale'
    /** link icon */
     | 'link'
    /** linked_camera icon */
     | 'linked_camera'
    /** list icon */
     | 'list'
    /** live_help icon */
     | 'live_help'
    /** live_tv icon */
     | 'live_tv'
    /** local_activity icon */
     | 'local_activity'
    /** local_airport icon */
     | 'local_airport'
    /** local_atm icon */
     | 'local_atm'
    /** local_attraction icon */
     | 'local_attraction'
    /** local_bar icon */
     | 'local_bar'
    /** local_cafe icon */
     | 'local_cafe'
    /** local_car_wash icon */
     | 'local_car_wash'
    /** local_convenience_store icon */
     | 'local_convenience_store'
    /** local_dining icon */
     | 'local_dining'
    /** local_drink icon */
     | 'local_drink'
    /** local_florist icon */
     | 'local_florist'
    /** local_gas_station icon */
     | 'local_gas_station'
    /** local_grocery_store icon */
     | 'local_grocery_store'
    /** local_hospital icon */
     | 'local_hospital'
    /** local_hotel icon */
     | 'local_hotel'
    /** local_laundry_service icon */
     | 'local_laundry_service'
    /** local_library icon */
     | 'local_library'
    /** local_mall icon */
     | 'local_mall'
    /** local_movies icon */
     | 'local_movies'
    /** local_offer icon */
     | 'local_offer'
    /** local_parking icon */
     | 'local_parking'
    /** local_pharmacy icon */
     | 'local_pharmacy'
    /** local_phone icon */
     | 'local_phone'
    /** local_pizza icon */
     | 'local_pizza'
    /** local_play icon */
     | 'local_play'
    /** local_post_office icon */
     | 'local_post_office'
    /** local_print_shop icon */
     | 'local_print_shop'
    /** local_printshop icon */
     | 'local_printshop'
    /** local_restaurant icon */
     | 'local_restaurant'
    /** local_see icon */
     | 'local_see'
    /** local_shipping icon */
     | 'local_shipping'
    /** local_taxi icon */
     | 'local_taxi'
    /** location_city icon */
     | 'location_city'
    /** location_disabled icon */
     | 'location_disabled'
    /** location_history icon */
     | 'location_history'
    /** location_off icon */
     | 'location_off'
    /** location_on icon */
     | 'location_on'
    /** location_searching icon */
     | 'location_searching'
    /** lock icon */
     | 'lock'
    /** lock_open icon */
     | 'lock_open'
    /** lock_outline icon */
     | 'lock_outline'
    /** looks icon */
     | 'looks'
    /** looks_five icon */
     | 'looks_five'
    /** looks_four icon */
     | 'looks_four'
    /** looks_one icon */
     | 'looks_one'
    /** looks_six icon */
     | 'looks_six'
    /** looks_three icon */
     | 'looks_three'
    /** looks_two icon */
     | 'looks_two'
    /** loop icon */
     | 'loop'
    /** loupe icon */
     | 'loupe'
    /** low_priority icon */
     | 'low_priority'
    /** loyalty icon */
     | 'loyalty'
    /** mail icon */
     | 'mail'
    /** mail_outline icon */
     | 'mail_outline'
    /** map icon */
     | 'map'
    /** markunread icon */
     | 'markunread'
    /** markunread_mailbox icon */
     | 'markunread_mailbox'
    /** memory icon */
     | 'memory'
    /** menu icon */
     | 'menu'
    /** merge_type icon */
     | 'merge_type'
    /** message icon */
     | 'message'
    /** messenger icon */
     | 'messenger'
    /** messenger_outline icon */
     | 'messenger_outline'
    /** mic icon */
     | 'mic'
    /** mic_none icon */
     | 'mic_none'
    /** mic_off icon */
     | 'mic_off'
    /** microphone icon */
     | 'microphone'
    /** minus icon */
     | 'minus'
    /** minus-circle icon */
     | 'minus-circle'
    /** minus-circle-fill icon */
     | 'minus-circle-fill'
    /** mms icon */
     | 'mms'
    /** mode_comment icon */
     | 'mode_comment'
    /** mode_edit icon */
     | 'mode_edit'
    /** monetization_on icon */
     | 'monetization_on'
    /** money icon */
     | 'money'
    /** money_off icon */
     | 'money_off'
    /** monochrome_photos icon */
     | 'monochrome_photos'
    /** mood icon */
     | 'mood'
    /** mood_bad icon */
     | 'mood_bad'
    /** more icon */
     | 'more'
    /** more_horiz icon */
     | 'more_horiz'
    /** more_vert icon */
     | 'more_vert'
    /** motorcycle icon */
     | 'motorcycle'
    /** mouse icon */
     | 'mouse'
    /** move_to_inbox icon */
     | 'move_to_inbox'
    /** movie icon */
     | 'movie'
    /** movie_creation icon */
     | 'movie_creation'
    /** movie_filter icon */
     | 'movie_filter'
    /** multiline_chart icon */
     | 'multiline_chart'
    /** multitrack_audio icon */
     | 'multitrack_audio'
    /** music_note icon */
     | 'music_note'
    /** music_video icon */
     | 'music_video'
    /** my_library_add icon */
     | 'my_library_add'
    /** my_library_books icon */
     | 'my_library_books'
    /** my_library_music icon */
     | 'my_library_music'
    /** my_location icon */
     | 'my_location'
    /** nature icon */
     | 'nature'
    /** nature_people icon */
     | 'nature_people'
    /** navigate_before icon */
     | 'navigate_before'
    /** navigate_next icon */
     | 'navigate_next'
    /** navigation icon */
     | 'navigation'
    /** near_me icon */
     | 'near_me'
    /** network_cell icon */
     | 'network_cell'
    /** network_check icon */
     | 'network_check'
    /** network_locked icon */
     | 'network_locked'
    /** network_wifi icon */
     | 'network_wifi'
    /** new_releases icon */
     | 'new_releases'
    /** next_week icon */
     | 'next_week'
    /** nfc icon */
     | 'nfc'
    /** no-reply icon */
     | 'no-reply'
    /** no_encryption icon */
     | 'no_encryption'
    /** no_sim icon */
     | 'no_sim'
    /** not_interested icon */
     | 'not_interested'
    /** note icon */
     | 'note'
    /** note_add icon */
     | 'note_add'
    /** notifications icon */
     | 'notifications'
    /** notifications_active icon */
     | 'notifications_active'
    /** notifications_none icon */
     | 'notifications_none'
    /** notifications_off icon */
     | 'notifications_off'
    /** notifications_on icon */
     | 'notifications_on'
    /** notifications_paused icon */
     | 'notifications_paused'
    /** now_wallpaper icon */
     | 'now_wallpaper'
    /** now_widgets icon */
     | 'now_widgets'
    /** number-eight icon */
     | 'number-eight'
    /** number-five icon */
     | 'number-five'
    /** number-four icon */
     | 'number-four'
    /** number-nine icon */
     | 'number-nine'
    /** number-one icon */
     | 'number-one'
    /** number-seven icon */
     | 'number-seven'
    /** number-six icon */
     | 'number-six'
    /** number-three icon */
     | 'number-three'
    /** number-two icon */
     | 'number-two'
    /** offline_pin icon */
     | 'offline_pin'
    /** ondemand_video icon */
     | 'ondemand_video'
    /** opacity icon */
     | 'opacity'
    /** open_in_browser icon */
     | 'open_in_browser'
    /** open_in_new icon */
     | 'open_in_new'
    /** open_with icon */
     | 'open_with'
    /** pages icon */
     | 'pages'
    /** pageview icon */
     | 'pageview'
    /** palette icon */
     | 'palette'
    /** pan_tool icon */
     | 'pan_tool'
    /** panorama icon */
     | 'panorama'
    /** panorama_fish_eye icon */
     | 'panorama_fish_eye'
    /** panorama_fisheye icon */
     | 'panorama_fisheye'
    /** panorama_horizontal icon */
     | 'panorama_horizontal'
    /** panorama_vertical icon */
     | 'panorama_vertical'
    /** panorama_wide_angle icon */
     | 'panorama_wide_angle'
    /** paper icon */
     | 'paper'
    /** paper-airplane icon */
     | 'paper-airplane'
    /** paperclip icon */
     | 'paperclip'
    /** party_mode icon */
     | 'party_mode'
    /** pause icon */
     | 'pause'
    /** pause_circle_filled icon */
     | 'pause_circle_filled'
    /** pause_circle_outline icon */
     | 'pause_circle_outline'
    /** payment icon */
     | 'payment'
    /** pencil icon */
     | 'pencil'
    /** pencil-circle icon */
     | 'pencil-circle'
    /** pencil-circle-fill icon */
     | 'pencil-circle-fill'
    /** people icon */
     | 'people'
    /** people_outline icon */
     | 'people_outline'
    /** perm_camera_mic icon */
     | 'perm_camera_mic'
    /** perm_contact_cal icon */
     | 'perm_contact_cal'
    /** perm_contact_calendar icon */
     | 'perm_contact_calendar'
    /** perm_data_setting icon */
     | 'perm_data_setting'
    /** perm_device_info icon */
     | 'perm_device_info'
    /** perm_device_information icon */
     | 'perm_device_information'
    /** perm_identity icon */
     | 'perm_identity'
    /** perm_media icon */
     | 'perm_media'
    /** perm_phone_msg icon */
     | 'perm_phone_msg'
    /** perm_scan_wifi icon */
     | 'perm_scan_wifi'
    /** person icon */
     | 'person'
    /** person_add icon */
     | 'person_add'
    /** person_outline icon */
     | 'person_outline'
    /** person_pin icon */
     | 'person_pin'
    /** person_pin_circle icon */
     | 'person_pin_circle'
    /** personal_video icon */
     | 'personal_video'
    /** pets icon */
     | 'pets'
    /** phone icon */
     | 'phone'
    /** phone_android icon */
     | 'phone_android'
    /** phone_bluetooth_speaker icon */
     | 'phone_bluetooth_speaker'
    /** phone_forwarded icon */
     | 'phone_forwarded'
    /** phone_in_talk icon */
     | 'phone_in_talk'
    /** phone_iphone icon */
     | 'phone_iphone'
    /** phone_locked icon */
     | 'phone_locked'
    /** phone_missed icon */
     | 'phone_missed'
    /** phone_paused icon */
     | 'phone_paused'
    /** phonelink icon */
     | 'phonelink'
    /** phonelink_erase icon */
     | 'phonelink_erase'
    /** phonelink_lock icon */
     | 'phonelink_lock'
    /** phonelink_off icon */
     | 'phonelink_off'
    /** phonelink_ring icon */
     | 'phonelink_ring'
    /** phonelink_setup icon */
     | 'phonelink_setup'
    /** photo icon */
     | 'photo'
    /** photo_album icon */
     | 'photo_album'
    /** photo_camera icon */
     | 'photo_camera'
    /** photo_filter icon */
     | 'photo_filter'
    /** photo_library icon */
     | 'photo_library'
    /** photo_size_select_actual icon */
     | 'photo_size_select_actual'
    /** photo_size_select_large icon */
     | 'photo_size_select_large'
    /** photo_size_select_small icon */
     | 'photo_size_select_small'
    /** picture icon */
     | 'picture'
    /** picture_as_pdf icon */
     | 'picture_as_pdf'
    /** picture_in_picture icon */
     | 'picture_in_picture'
    /** picture_in_picture_alt icon */
     | 'picture_in_picture_alt'
    /** pie_chart icon */
     | 'pie_chart'
    /** pie_chart_outlined icon */
     | 'pie_chart_outlined'
    /** pin_drop icon */
     | 'pin_drop'
    /** place icon */
     | 'place'
    /** play icon */
     | 'play'
    /** play-fill icon */
     | 'play-fill'
    /** play_arrow icon */
     | 'play_arrow'
    /** play_circle_fill icon */
     | 'play_circle_fill'
    /** play_circle_filled icon */
     | 'play_circle_filled'
    /** play_circle_outline icon */
     | 'play_circle_outline'
    /** play_for_work icon */
     | 'play_for_work'
    /** playlist_add icon */
     | 'playlist_add'
    /** playlist_add_check icon */
     | 'playlist_add_check'
    /** playlist_play icon */
     | 'playlist_play'
    /** plus icon */
     | 'plus'
    /** plus-circle icon */
     | 'plus-circle'
    /** plus-circle-fill icon */
     | 'plus-circle-fill'
    /** plus_one icon */
     | 'plus_one'
    /** poll icon */
     | 'poll'
    /** polymer icon */
     | 'polymer'
    /** pool icon */
     | 'pool'
    /** portable_wifi_off icon */
     | 'portable_wifi_off'
    /** portrait icon */
     | 'portrait'
    /** power icon */
     | 'power'
    /** power_input icon */
     | 'power_input'
    /** power_settings_new icon */
     | 'power_settings_new'
    /** pregnant_woman icon */
     | 'pregnant_woman'
    /** present_to_all icon */
     | 'present_to_all'
    /** price-tag icon */
     | 'price-tag'
    /** price-tag-fill icon */
     | 'price-tag-fill'
    /** price-tag-plus icon */
     | 'price-tag-plus'
    /** print icon */
     | 'print'
    /** print-default icon */
     | 'print-default'
    /** print-left icon */
     | 'print-left'
    /** print-right icon */
     | 'print-right'
    /** print-with-receipt icon */
     | 'print-with-receipt'
    /** priority_high icon */
     | 'priority_high'
    /** public icon */
     | 'public'
    /** publish icon */
     | 'publish'
    /** query_builder icon */
     | 'query_builder'
    /** question_answer icon */
     | 'question_answer'
    /** queue icon */
     | 'queue'
    /** queue_music icon */
     | 'queue_music'
    /** queue_play_next icon */
     | 'queue_play_next'
    /** quick_contacts_dialer icon */
     | 'quick_contacts_dialer'
    /** quick_contacts_mail icon */
     | 'quick_contacts_mail'
    /** radio icon */
     | 'radio'
    /** radio_button_checked icon */
     | 'radio_button_checked'
    /** radio_button_off icon */
     | 'radio_button_off'
    /** radio_button_on icon */
     | 'radio_button_on'
    /** radio_button_unchecked icon */
     | 'radio_button_unchecked'
    /** rate_review icon */
     | 'rate_review'
    /** receipt icon */
     | 'receipt'
    /** recent_actors icon */
     | 'recent_actors'
    /** record_voice_over icon */
     | 'record_voice_over'
    /** redeem icon */
     | 'redeem'
    /** redo icon */
     | 'redo'
    /** refresh icon */
     | 'refresh'
    /** remove icon */
     | 'remove'
    /** remove_circle icon */
     | 'remove_circle'
    /** remove_circle_outline icon */
     | 'remove_circle_outline'
    /** remove_from_queue icon */
     | 'remove_from_queue'
    /** remove_red_eye icon */
     | 'remove_red_eye'
    /** remove_shopping_cart icon */
     | 'remove_shopping_cart'
    /** reorder icon */
     | 'reorder'
    /** repeat icon */
     | 'repeat'
    /** repeat_one icon */
     | 'repeat_one'
    /** replay icon */
     | 'replay'
    /** replay_five icon */
     | 'replay_five'
    /** replay_onezero icon */
     | 'replay_onezero'
    /** replay_threezero icon */
     | 'replay_threezero'
    /** reply icon */
     | 'reply'
    /** reply_all icon */
     | 'reply_all'
    /** report icon */
     | 'report'
    /** report_problem icon */
     | 'report_problem'
    /** restaurant icon */
     | 'restaurant'
    /** restaurant_menu icon */
     | 'restaurant_menu'
    /** restore icon */
     | 'restore'
    /** restore_page icon */
     | 'restore_page'
    /** return icon */
     | 'return'
    /** ring_volume icon */
     | 'ring_volume'
    /** room icon */
     | 'room'
    /** room_service icon */
     | 'room_service'
    /** rotate_left icon */
     | 'rotate_left'
    /** rotate_ninezero_degrees_ccw icon */
     | 'rotate_ninezero_degrees_ccw'
    /** rotate_right icon */
     | 'rotate_right'
    /** rounded_corner icon */
     | 'rounded_corner'
    /** router icon */
     | 'router'
    /** rowing icon */
     | 'rowing'
    /** rss_feed icon */
     | 'rss_feed'
    /** rv_hookup icon */
     | 'rv_hookup'
    /** satellite icon */
     | 'satellite'
    /** save icon */
     | 'save'
    /** scanner icon */
     | 'scanner'
    /** schedule icon */
     | 'schedule'
    /** school icon */
     | 'school'
    /** screen_lock_landscape icon */
     | 'screen_lock_landscape'
    /** screen_lock_portrait icon */
     | 'screen_lock_portrait'
    /** screen_lock_rotation icon */
     | 'screen_lock_rotation'
    /** screen_rotation icon */
     | 'screen_rotation'
    /** screen_share icon */
     | 'screen_share'
    /** sd_card icon */
     | 'sd_card'
    /** sd_storage icon */
     | 'sd_storage'
    /** search icon */
     | 'search'
    /** search-amazon icon */
     | 'search-amazon'
    /** security icon */
     | 'security'
    /** select_all icon */
     | 'select_all'
    /** send icon */
     | 'send'
    /** sentiment_dissatisfied icon */
     | 'sentiment_dissatisfied'
    /** sentiment_neutral icon */
     | 'sentiment_neutral'
    /** sentiment_satisfied icon */
     | 'sentiment_satisfied'
    /** sentiment_very_dissatisfied icon */
     | 'sentiment_very_dissatisfied'
    /** sentiment_very_satisfied icon */
     | 'sentiment_very_satisfied'
    /** settings icon */
     | 'settings'
    /** settings_applications icon */
     | 'settings_applications'
    /** settings_backup_restore icon */
     | 'settings_backup_restore'
    /** settings_bluetooth icon */
     | 'settings_bluetooth'
    /** settings_brightness icon */
     | 'settings_brightness'
    /** settings_cell icon */
     | 'settings_cell'
    /** settings_display icon */
     | 'settings_display'
    /** settings_ethernet icon */
     | 'settings_ethernet'
    /** settings_input_antenna icon */
     | 'settings_input_antenna'
    /** settings_input_component icon */
     | 'settings_input_component'
    /** settings_input_composite icon */
     | 'settings_input_composite'
    /** settings_input_hdmi icon */
     | 'settings_input_hdmi'
    /** settings_input_svideo icon */
     | 'settings_input_svideo'
    /** settings_overscan icon */
     | 'settings_overscan'
    /** settings_phone icon */
     | 'settings_phone'
    /** settings_power icon */
     | 'settings_power'
    /** settings_remote icon */
     | 'settings_remote'
    /** settings_system_daydream icon */
     | 'settings_system_daydream'
    /** settings_voice icon */
     | 'settings_voice'
    /** share icon */
     | 'share'
    /** shipment icon */
     | 'shipment'
    /** shop icon */
     | 'shop'
    /** shop_two icon */
     | 'shop_two'
    /** shopping_basket icon */
     | 'shopping_basket'
    /** shopping_cart icon */
     | 'shopping_cart'
    /** short_text icon */
     | 'short_text'
    /** show_chart icon */
     | 'show_chart'
    /** shuffle icon */
     | 'shuffle'
    /** signal_cellular_connected_no_internet_four_bar icon */
     | 'signal_cellular_connected_no_internet_four_bar'
    /** signal_cellular_four_bar icon */
     | 'signal_cellular_four_bar'
    /** signal_cellular_no_sim icon */
     | 'signal_cellular_no_sim'
    /** signal_cellular_null icon */
     | 'signal_cellular_null'
    /** signal_cellular_off icon */
     | 'signal_cellular_off'
    /** signal_wifi_four_bar icon */
     | 'signal_wifi_four_bar'
    /** signal_wifi_four_bar_lock icon */
     | 'signal_wifi_four_bar_lock'
    /** signal_wifi_off icon */
     | 'signal_wifi_off'
    /** sim_card icon */
     | 'sim_card'
    /** sim_card_alert icon */
     | 'sim_card_alert'
    /** skip_next icon */
     | 'skip_next'
    /** skip_previous icon */
     | 'skip_previous'
    /** slideshow icon */
     | 'slideshow'
    /** slow_motion_video icon */
     | 'slow_motion_video'
    /** smartphone icon */
     | 'smartphone'
    /** smoke_free icon */
     | 'smoke_free'
    /** smoking_rooms icon */
     | 'smoking_rooms'
    /** sms icon */
     | 'sms'
    /** sms_failed icon */
     | 'sms_failed'
    /** snooze icon */
     | 'snooze'
    /** sort icon */
     | 'sort'
    /** sort-alt icon */
     | 'sort-alt'
    /** sort_alt2 icon */
     | 'sort_alt2'
    /** sort_by_alpha icon */
     | 'sort_by_alpha'
    /** spa icon */
     | 'spa'
    /** space_bar icon */
     | 'space_bar'
    /** speaker icon */
     | 'speaker'
    /** speaker_group icon */
     | 'speaker_group'
    /** speaker_notes icon */
     | 'speaker_notes'
    /** speaker_notes_off icon */
     | 'speaker_notes_off'
    /** speaker_phone icon */
     | 'speaker_phone'
    /** spellcheck icon */
     | 'spellcheck'
    /** spinner icon */
     | 'spinner'
    /** star icon */
     | 'star'
    /** star-fill icon */
     | 'star-fill'
    /** star-half icon */
     | 'star-half'
    /** star_border icon */
     | 'star_border'
    /** star_outline icon */
     | 'star_outline'
    /** stars icon */
     | 'stars'
    /** stay_current_landscape icon */
     | 'stay_current_landscape'
    /** stay_current_portrait icon */
     | 'stay_current_portrait'
    /** stay_primary_landscape icon */
     | 'stay_primary_landscape'
    /** stay_primary_portrait icon */
     | 'stay_primary_portrait'
    /** stop icon */
     | 'stop'
    /** stop_screen_share icon */
     | 'stop_screen_share'
    /** storage icon */
     | 'storage'
    /** store icon */
     | 'store'
    /** store_mall_directory icon */
     | 'store_mall_directory'
    /** straighten icon */
     | 'straighten'
    /** streetview icon */
     | 'streetview'
    /** strikethrough_s icon */
     | 'strikethrough_s'
    /** style icon */
     | 'style'
    /** subdirectory_arrow_left icon */
     | 'subdirectory_arrow_left'
    /** subdirectory_arrow_right icon */
     | 'subdirectory_arrow_right'
    /** subject icon */
     | 'subject'
    /** subscriptions icon */
     | 'subscriptions'
    /** subtitles icon */
     | 'subtitles'
    /** subway icon */
     | 'subway'
    /** Alias for "checkmark" */
     | 'success'
    /** supervisor_account icon */
     | 'supervisor_account'
    /** surround_sound icon */
     | 'surround_sound'
    /** swap_calls icon */
     | 'swap_calls'
    /** swap_horiz icon */
     | 'swap_horiz'
    /** swap_vert icon */
     | 'swap_vert'
    /** swap_vert_circle icon */
     | 'swap_vert_circle'
    /** swap_vertical_circle icon */
     | 'swap_vertical_circle'
    /** switch_camera icon */
     | 'switch_camera'
    /** switch_video icon */
     | 'switch_video'
    /** sync icon */
     | 'sync'
    /** sync_disabled icon */
     | 'sync_disabled'
    /** sync_problem icon */
     | 'sync_problem'
    /** system_update icon */
     | 'system_update'
    /** system_update_alt icon */
     | 'system_update_alt'
    /** system_update_tv icon */
     | 'system_update_tv'
    /** tab icon */
     | 'tab'
    /** tab_unselected icon */
     | 'tab_unselected'
    /** tablet icon */
     | 'tablet'
    /** tablet_android icon */
     | 'tablet_android'
    /** tablet_mac icon */
     | 'tablet_mac'
    /** tag_faces icon */
     | 'tag_faces'
    /** tap_and_play icon */
     | 'tap_and_play'
    /** terrain icon */
     | 'terrain'
    /** text_fields icon */
     | 'text_fields'
    /** text_format icon */
     | 'text_format'
    /** textsms icon */
     | 'textsms'
    /** texture icon */
     | 'texture'
    /** theaters icon */
     | 'theaters'
    /** threed_rotation icon */
     | 'threed_rotation'
    /** thumb_down icon */
     | 'thumb_down'
    /** thumb_up icon */
     | 'thumb_up'
    /** thumbs_up_down icon */
     | 'thumbs_up_down'
    /** time_to_leave icon */
     | 'time_to_leave'
    /** timelapse icon */
     | 'timelapse'
    /** timeline icon */
     | 'timeline'
    /** timer icon */
     | 'timer'
    /** timer_off icon */
     | 'timer_off'
    /** timer_onezero icon */
     | 'timer_onezero'
    /** timer_three icon */
     | 'timer_three'
    /** title icon */
     | 'title'
    /** toc icon */
     | 'toc'
    /** today icon */
     | 'today'
    /** toll icon */
     | 'toll'
    /** tonality icon */
     | 'tonality'
    /** touch_app icon */
     | 'touch_app'
    /** toys icon */
     | 'toys'
    /** track_changes icon */
     | 'track_changes'
    /** traffic icon */
     | 'traffic'
    /** train icon */
     | 'train'
    /** tram icon */
     | 'tram'
    /** transfer_within_a_station icon */
     | 'transfer_within_a_station'
    /** transform icon */
     | 'transform'
    /** translate icon */
     | 'translate'
    /** trash icon */
     | 'trash'
    /** trending_down icon */
     | 'trending_down'
    /** trending_flat icon */
     | 'trending_flat'
    /** trending_neutral icon */
     | 'trending_neutral'
    /** trending_up icon */
     | 'trending_up'
    /** truck icon */
     | 'truck'
    /** tune icon */
     | 'tune'
    /** turned_in icon */
     | 'turned_in'
    /** turned_in_not icon */
     | 'turned_in_not'
    /** tv icon */
     | 'tv'
    /** unarchive icon */
     | 'unarchive'
    /** undo icon */
     | 'undo'
    /** unfold_less icon */
     | 'unfold_less'
    /** unfold_more icon */
     | 'unfold_more'
    /** unsorted icon */
     | 'unsorted'
    /** update icon */
     | 'update'
    /** usb icon */
     | 'usb'
    /** verified_user icon */
     | 'verified_user'
    /** vertical-dots icon */
     | 'vertical-dots'
    /** vertical_align_bottom icon */
     | 'vertical_align_bottom'
    /** vertical_align_center icon */
     | 'vertical_align_center'
    /** vertical_align_top icon */
     | 'vertical_align_top'
    /** vibration icon */
     | 'vibration'
    /** video_call icon */
     | 'video_call'
    /** video_collection icon */
     | 'video_collection'
    /** video_label icon */
     | 'video_label'
    /** video_library icon */
     | 'video_library'
    /** videocam icon */
     | 'videocam'
    /** videocam_off icon */
     | 'videocam_off'
    /** videogame_asset icon */
     | 'videogame_asset'
    /** view_agenda icon */
     | 'view_agenda'
    /** view_array icon */
     | 'view_array'
    /** view_carousel icon */
     | 'view_carousel'
    /** view_column icon */
     | 'view_column'
    /** view_comfortable icon */
     | 'view_comfortable'
    /** view_comfy icon */
     | 'view_comfy'
    /** view_compact icon */
     | 'view_compact'
    /** view_day icon */
     | 'view_day'
    /** view_headline icon */
     | 'view_headline'
    /** view_list icon */
     | 'view_list'
    /** view_module icon */
     | 'view_module'
    /** view_quilt icon */
     | 'view_quilt'
    /** view_stream icon */
     | 'view_stream'
    /** view_week icon */
     | 'view_week'
    /** vignette icon */
     | 'vignette'
    /** visibility icon */
     | 'visibility'
    /** visibility_off icon */
     | 'visibility_off'
    /** voice_chat icon */
     | 'voice_chat'
    /** voicemail icon */
     | 'voicemail'
    /** volume_down icon */
     | 'volume_down'
    /** volume_mute icon */
     | 'volume_mute'
    /** volume_off icon */
     | 'volume_off'
    /** volume_up icon */
     | 'volume_up'
    /** vpn_key icon */
     | 'vpn_key'
    /** vpn_lock icon */
     | 'vpn_lock'
    /** wallet_giftcard icon */
     | 'wallet_giftcard'
    /** wallet_membership icon */
     | 'wallet_membership'
    /** wallet_travel icon */
     | 'wallet_travel'
    /** wallpaper icon */
     | 'wallpaper'
    /** warning icon */
     | 'warning'
    /** watch icon */
     | 'watch'
    /** watch_later icon */
     | 'watch_later'
    /** wb_auto icon */
     | 'wb_auto'
    /** wb_cloudy icon */
     | 'wb_cloudy'
    /** wb_incandescent icon */
     | 'wb_incandescent'
    /** wb_iridescent icon */
     | 'wb_iridescent'
    /** wb_sunny icon */
     | 'wb_sunny'
    /** wc icon */
     | 'wc'
    /** web icon */
     | 'web'
    /** web_asset icon */
     | 'web_asset'
    /** weekend icon */
     | 'weekend'
    /** whatshot icon */
     | 'whatshot'
    /** widgets icon */
     | 'widgets'
    /** wifi icon */
     | 'wifi'
    /** wifi_lock icon */
     | 'wifi_lock'
    /** wifi_tethering icon */
     | 'wifi_tethering'
    /** work icon */
     | 'work'
    /** wrap_text icon */
     | 'wrap_text'
    /** x icon */
     | 'x'
    /** x-circle icon */
     | 'x-circle'
    /** x-circle-fill icon */
     | 'x-circle-fill'
    /** youtube_searched_for icon */
     | 'youtube_searched_for'
    /** zoom_in icon */
     | 'zoom_in'
    /** zoom_out icon */
     | 'zoom_out'
    /** zoom_out_map icon */
     | 'zoom_out_map';
    type Size = 
    /** large (default) */
    'large'
    /** medium */
     | 'medium'
    /** small */
     | 'small'
    /** tiny */
     | 'tiny'
    /** xlarge */
     | 'xlarge'
    /** xsmall */
     | 'xsmall'
    /** xxlarge */
     | 'xxlarge'
    /** xxsmall */
     | 'xxsmall';
}
